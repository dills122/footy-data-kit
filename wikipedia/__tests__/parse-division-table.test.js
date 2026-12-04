import { parseDivisionTable } from '../parsers/parse-division-table.js';

const firstDivisionHead = `
  <div id="First_Division"></div>
  <div class="wikitable">
    <table>
      <tr>
        <th>Pos</th>
        <th>Club</th>
        <th>Pld</th>
        <th>Won</th>
        <th>Drawn</th>
        <th>Lost</th>
        <th>GF</th>
        <th>GA</th>
        <th>Pts</th>
        <th>Notes</th>
      </tr>
      <tr>
        <td>1</td>
        <th scope="row"><a>Blackburn Rovers</a></th>
        <td>30</td>
        <td>20</td>
        <td>5</td>
        <td>5</td>
        <td>80</td>
        <td>40</td>
        <td>45</td>
        <td>Relegated to Second Division</td>
      </tr>
      <tr>
        <td>2</td>
        <th scope="row"><a>Burnley</a></th>
        <td>30</td>
        <td>10</td>
        <td>10</td>
        <td>10</td>
        <td>50</td>
        <td>50</td>
        <td>30</td>
        <td>Expansion club admitted this season</td>
      </tr>
    </table>
  </div>
`;

describe('parseDivisionTable', () => {
  test('parses standard First Division tables and derives status flags', () => {
    const rows = parseDivisionTable(firstDivisionHead, 'first');

    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({
      team: 'Blackburn Rovers',
      pos: 1,
      wasRelegated: true,
      wasPromoted: false,
      isExpansionTeam: false,
      notes: 'Relegated to Second Division',
    });

    expect(rows[1]).toMatchObject({
      team: 'Burnley',
      pos: 2,
      wasRelegated: false,
      wasPromoted: false,
      isExpansionTeam: true,
    });
  });

  test('falls back to legacy headers and carries notes via rowspan for promotions', () => {
    const legacyHtml = `
      <div>
        <span id="Final_league_table"></span>
      </div>
      <div class="wikitable">
        <table>
          <tr>
            <th>No</th>
            <th>Side</th>
            <th>P</th>
            <th>Pts</th>
            <th>Remarks</th>
          </tr>
          <tr>
            <td>1</td>
            <th scope="row"><a>Derby County</a></th>
            <td>34</td>
            <td>40</td>
            <td>Promoted to First Division</td>
          </tr>
          <tr>
            <td>2</td>
            <th scope="row"><a>Sheffield United</a></th>
            <td>34</td>
            <td>38</td>
            <td rowspan="2">Promoted to First Division</td>
          </tr>
          <tr>
            <td>3</td>
            <th scope="row"><a>Stoke</a></th>
            <td>34</td>
            <td>36</td>
          </tr>
        </table>
      </div>
    `;

    const rows = parseDivisionTable(legacyHtml, 'second');

    expect(rows).toHaveLength(3);
    expect(rows[0]).toMatchObject({
      team: 'Derby County',
      pos: 1,
      wasPromoted: true,
      notes: 'Promoted to First Division',
    });

    expect(rows[2]).toMatchObject({
      team: 'Stoke',
      pos: 3,
      wasPromoted: true,
      notes: 'Promoted to First Division',
    });
  });

  test('finds division tables inside Wikipedia section wrappers', () => {
    const html = `
      <section aria-labelledby="First_Division">
        <div class="mw-heading mw-heading2"><h2 id="First_Division">First Division</h2></div>
        <table class="wikitable">
          <tr>
            <th>Pos</th>
            <th>Club</th>
            <th>Pld</th>
            <th>Pts</th>
            <th>Notes</th>
          </tr>
          <tr>
            <td>21</td>
            <th scope="row"><a>Manchester City</a></th>
            <td>42</td>
            <td>39</td>
            <td>Relegated to Second Division</td>
          </tr>
        </table>
      </section>
    `;

    const rows = parseDivisionTable(html, 'first');
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      team: 'Manchester City',
      wasRelegated: true,
      notes: 'Relegated to Second Division',
    });
  });

  test('finds the table for each division when the headings share a section', () => {
    const standings = (team) => `
      <table class="wikitable">
        <tr><th>Pos</th><th>Club</th><th>Pld</th><th>Pts</th></tr>
        <tr><td>1</td><th scope="row"><a>${team}</a></th><td>42</td><td>75</td></tr>
      </table>
    `;
    const html = `
      <section>
        <h2>League tables</h2>
        <div class="mw-heading mw-heading3"><h3 id="First_Division">First Division</h3></div>
        ${standings('First Division Club')}
        <div class="mw-heading mw-heading3"><h3 id="Second_Division">Second Division</h3></div>
        ${standings('Second Division Club')}
      </section>
    `;

    expect(parseDivisionTable(html, 'first').map(({ team }) => team)).toEqual([
      'First Division Club',
    ]);
    expect(parseDivisionTable(html, 'second').map(({ team }) => team)).toEqual([
      'Second Division Club',
    ]);
  });

  test('does not return a later division table when the requested division has none', () => {
    const html = `
      <section>
        <h3 id="First_Division">First Division</h3>
        <p>No standings available.</p>
        <h3 id="Second_Division">Second Division</h3>
        <table class="wikitable">
          <tr><th>Pos</th><th>Club</th><th>Pld</th><th>Pts</th></tr>
          <tr><td>1</td><th scope="row"><a>Second Division Club</a></th><td>42</td><td>75</td></tr>
        </table>
      </section>
    `;

    expect(parseDivisionTable(html, 'first')).toEqual([]);
  });

  test('returns empty array when no league table header can be found', () => {
    const html = '<div><p>No table here</p></div>';
    expect(parseDivisionTable(html, 'second')).toEqual([]);
  });

  test('does not treat play-off qualification legend markers as automatic promotion', () => {
    const html = `
      <div>
        <span id="Second_Division"></span>
      </div>
      <div class="wikitable">
        <table>
          <tr>
            <th>Pos</th>
            <th>Club</th>
            <th>Pld</th>
            <th>Pts</th>
            <th>Notes</th>
          </tr>
          <tr>
            <td>1</td>
            <th scope="row"><a>Club A</a></th>
            <td>46</td>
            <td>90</td>
            <td>Promotion to First Division</td>
          </tr>
          <tr>
            <td>2</td>
            <th scope="row"><a>Club B</a> (Q)</th>
            <td>46</td>
            <td>74</td>
            <td>Qualification for the Second Division play-offs</td>
          </tr>
          <tr>
            <td>3</td>
            <th scope="row"><a>Club C</a> (W)</th>
            <td>46</td>
            <td>73</td>
            <td>Second Division play-off winners</td>
          </tr>
        </table>
      </div>
      <div class="legend">(Q) Qualification for the Second Division play-offs; (W) Second Division play-off winners</div>
    `;

    const rows = parseDivisionTable(html, 'second');

    expect(rows[1]).toMatchObject({
      team: 'Club B',
      wasPromoted: false,
    });
    expect(rows[2]).toMatchObject({
      team: 'Club C',
      wasPromoted: true,
    });
  });
});

describe('classic division header precedence', () => {
  const section = (heading, team) => `
    <section>
      <h2>${heading}</h2>
      <h3>Final standings</h3>
      <div><table class="wikitable">
        <tr><th>Pos</th><th>Club</th><th>Pts</th></tr>
        <tr><td>1</td><td>${team}</td><td>42</td></tr>
      </table></div>
    </section>`;

  const generic = section('<span id="League_table">League table</span>', 'Generic');
  const headline = section('<span class="mw-headline">Second Division</span>', 'Headline');
  const alias = section('<span id="Football_League_Second_Division"></span>', 'Alias');
  const canonical = section('<span id="Second_Division"></span>', 'Canonical');

  test('a single generic league table belongs only to the first division', () => {
    expect(parseDivisionTable(generic, 'first')[0].team).toBe('Generic');
    expect(parseDivisionTable(generic, 'second', { allowGenericHeader: false })).toEqual([]);
  });

  test.each([
    [generic + headline + alias + canonical, 'Canonical'],
    [generic + headline + alias, 'Alias'],
    [generic + headline, 'Headline'],
    [generic, 'Generic'],
  ])('selects the expected nested standings (case %#)', (html, team) => {
    expect(parseDivisionTable(html, 'second').map((row) => [row.team, row.points])).toEqual([
      [team, 42],
    ]);
  });
});
