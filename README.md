# Web Development Project 6 - *SkyDash*

Submitted by: **Barisua Ntor-Ue**

This web app: **SkyDash is a real-time US weather dashboard. It fetches live current-weather data for 25 major US cities from the Open-Meteo API and displays it in a searchable, filterable list alongside summary statistics and two interactive charts. Clicking any city navigates to a dedicated detail page (with its own unique URL) showing additional weather metrics like feels-like temperature, cloud cover, pressure, precipitation, and wind direction. Data auto-refreshes every 10 minutes.**

Time spent: **10** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **Clicking on an item in the list view displays more details about it**
  - Clicking on an item in the dashboard list navigates to a detail view for that item
  - Detail view includes extra information about the item not included in the dashboard view
  - The same sidebar is displayed in detail view as in dashboard view
  - *To ensure an accurate grade, your sidebar **must** be viewable when showing the details view in your recording.*
- [x] **Each detail view of an item has a direct, unique URL link to that item's detail view page**
  -  *To ensure an accurate grade, the URL/address bar of your web browser **must** be viewable in your recording.*
- [x] **The app includes at least two unique charts developed using the fetched data that tell an interesting story**
  - At least two charts should be incorporated into the dashboard view of the site
  - Each chart should describe a different aspect of the dataset


The following **optional** features are implemented:

- [x] The site's customized dashboard contains more content that explains what is interesting about the data 
  - e.g., an additional description, graph annotation, suggestion for which filters to use, or an additional page that explains more about the data
- [x] The site allows users to toggle between different data visualizations
  - User should be able to use some mechanism to toggle between displaying and hiding visualizations 

  
The following **additional** features are implemented:

* [x] Data auto-refreshes every 10 minutes via `setInterval`, so temperatures, conditions, and icons update in the background without a page reload
* [x] Custom glassmorphic, dark-themed UI with an animated starfield, drifting glow blobs, and gradient accents
* [x] Weather condition icons and labels derived from WMO weather codes returned by the API
* [x] Detail page surfaces additional metrics (feels-like temperature, wind direction, cloud cover, pressure, precipitation, coordinates) that are fetched but not shown on the dashboard
* [x] A dynamic annotation below the charts calls out the hottest/coldest city and the temperature spread across all tracked cities
* [x] The temperature chart can be toggled between a bar and a line view, and the entire charts section can be shown/hidden

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='Animation2.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace this with whatever GIF tool you used! -->
GIF created with ScreenToGif  
<!-- Recommended tools:
[Kap](https://getkap.co/) for macOS
[ScreenToGif](https://www.screentogif.com/) for Windows
[peek](https://github.com/phw/peek) for Linux. -->

## Notes

Restructuring the dashboard to introduce routing was the main challenge: the weather data was originally fetched once inside the dashboard component, but the detail view also needed access to it. I lifted the fetch logic up into `App.jsx` and passed the fetched list down as a prop to both the `Dashboard` and `CityDetail` route components so both views share the same live data without re-fetching. I also had to request a few additional current-weather fields (apparent temperature, cloud cover, pressure, precipitation, wind direction) from the Open-Meteo API so the detail view would have genuinely new information to show beyond what's already in the dashboard rows. Picking chart types that told a distinct story was another consideration — I settled on a bar chart ranking cities by temperature and a pie chart breaking down the distribution of weather conditions, since each highlights a different dimension of the dataset.

## License

    Copyright 2026 Barisua Ntor-Ue

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
