https://yuvrajsingla1701.github.io/Nadipaar-journey-planner/
Nadipaar Journey Planner
How the Journey Planner Works
The journey planner allows users to select their starting and destination jetties, date and departure time.
JavaScript reads the network data from the JSON file and checks each trip to find direct boats.
It checks whether the starting jetty appears before the destination jetty in the trip's stops.
The planner checks the service timetable to see whether each boat operates on the selected day.
It also applies special-date timetable changes, such as mela and holiday services.
Boats departing before the selected time are removed from the results.
The remaining boats are sorted by departure time and displayed with their arrival time, route and service days.
