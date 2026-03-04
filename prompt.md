Create a web app that shows calendar entries visually through time. 
1. There is a calendar-like grid with one square per day. 
  1. The squares are shown left-to-right monday-sunday 
2. Each calendar entry is shown based on the start and end time.
3. Each calendar entry is shown as a horizontal bar. 
    1. If the entry is the only one in the day, vertically it takes up the whole space.
    2. If there are two overlapping entries in a day, each gets 50% of the vertical space.
    3. A calendar entry can span days. It has a start date and time, and and end date and time.
4. Below the grid is a list of events
    1. Events are grouped by day.
    2. Each day has a title stating the day of the week (eg Monday, Tuesday, Wednesday) and the date (March 2 for example).
    3. Within each day section there is a list with
        1. A colored circle that matches the color of the item in the grid.
        2. The start time of the event
        3. The full title of the event
        4. The end time of the event. If the end is a different day, put the date and the time.
        5. Events are only shown on the day in which they start
    

