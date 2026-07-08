# Web Development Project 5 - *SkyDash*

Submitted by: **Barisua Ntor-Ue**

This web app: **SkyDash is a real-time US weather dashboard. It fetches live current-weather data for 25 major US cities from the Open-Meteo API and displays it in a searchable, filterable list alongside summary statistics like average temperature, the hottest city, and the most common weather condition. Data auto-refreshes every 10 minutes.**

Time spent: **8** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The site has a dashboard displaying a list of data fetched using an API call**
  - The dashboard should display at least 10 unique items, one per row
  - The dashboard includes at least two features in each row
- [x] **`useEffect` React hook and `async`/`await` are used**
- [x] **The app dashboard includes at least three summary statistics about the data** 
  - The app dashboard includes at least three summary statistics about the data, such as:
    - Average temperature across all tracked cities
    - The hottest city and its current temperature
    - The most common current weather condition across all cities
- [x] **A search bar allows the user to search for an item in the fetched data**
  - The search bar **correctly** filters items in the list, only displaying items matching the search query
  - The list of results dynamically updates as the user types into the search bar
- [x] **An additional filter allows the user to restrict displayed items by specified categories**
  - The filter restricts items in the list using a **different attribute** than the search bar 
  - The filter **correctly** filters items in the list, only displaying items matching the filter attribute in the dashboard
  - The dashboard list dynamically updates as the user adjusts the filter

The following **optional** features are implemented:

- [x] Multiple filters can be applied simultaneously
- [x] Filters use different input types
  - e.g., as a text input, a dropdown or radio selection, and/or a slider
- [ ] The user can enter specific bounds for filter values

The following **additional** features are implemented:

* [x] Data auto-refreshes every 10 minutes via `setInterval`, so temperatures, conditions, and icons update in the background without a page reload
* [x] Custom glassmorphic, dark-themed UI with an animated starfield, drifting glow blobs, and gradient accents
* [x] Weather condition icons and labels derived from WMO weather codes returned by the API

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='http://i.imgur.com/link/to/your/gif/file.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace this with whatever GIF tool you used! -->
GIF created with ...  
<!-- Recommended tools:
[Kap](https://getkap.co/) for macOS
[ScreenToGif](https://www.screentogif.com/) for Windows
[peek](https://github.com/phw/peek) for Linux. -->

## Notes

Building the UI was a challenge, along with finding the right weather API to use. I initially tried a different weather API, but it had a low request rate limit that made development difficult. I switched to Open-Meteo, which doesn't require an API key and has a generous free tier. Since Open-Meteo's forecast endpoint accepts comma-separated lists of coordinates but returns weather data without city names attached, I had to map my own list of city data (name, state, region, lat/lon) to the API response by index in App.jsx in order to merge the two together and display meaningful information in the dashboard.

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
