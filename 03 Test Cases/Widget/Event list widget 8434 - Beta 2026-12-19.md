# Event list widget · Beta · December 19, 2026

The two supported dashed options worked in the existing in-app browser session for venue 1859. The original test URL used an unsupported spelling for hiding buttons. No settings, permissions or carts changed.

## TC-01 · Compare direct links

1. Open the [default widget](https://beta.showpass.com/widget/venues/1859/events/). Expect a light grid. At 839 px, the first six events appeared in two columns with six Buy tickets buttons.
2. Open the [original customized link](https://beta.showpass.com/widget/venues/1859/events/?theme-dark=true&layout-list=true&show-buttons=false). Expect a dark list with the same events. The same six appeared in order in a single column. Buy tickets remained visible at 839 and 1280 px.
3. Change only the last parameter to [show_buttons=false](https://beta.showpass.com/widget/venues/1859/events/?theme-dark=true&layout-list=true&show_buttons=false). At 1280 px all six visible Buy tickets buttons disappeared. Load more events remained. Switching back restored the buttons. The alias list in revision 892735efb7 supports theme-dark and layout-list. It omits show-buttons.

## TC-02 · Select the same event

Open Chasing Winter Music Festival from the card title in each original link and select the December 3, 2026 9 PM EST occurrence. Both opened the festival seat picker with Section 1 starting at CAD $56.99. No seats selected. Both original lists reopened.

Repeated with the corrected link and all six purchase buttons hidden. The festival card opened the same occurrence and Section 1 price. Left the default and corrected lists open.

## Results

| Check | Result |
| --- | --- |
| TC-01 Direct links, matching cards, theme and layout | Passed |
| TC-01 Hide buttons using show_buttons=false | Passed |
| TC-02 Same event and ticket selection | Passed |
| Manage Widgets employee permissions | Not run |
