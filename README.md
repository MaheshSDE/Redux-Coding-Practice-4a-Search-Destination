In this project, let's build a **Destination Search** app by applying the
concepts we have learned till now.

### Refer to the image below:

<br/>
<div style="text-align: center;">
    <video controls style="max-width:70%;box-shadow:0 2.8px 2.2px rgba(0, 0, 0, 0.12)">
        <source src="https://res.cloudinary.com/dpvbaiyus/video/upload/v1719297898/search-destination-2_cvt8es.mp4" type="video/mp4">
        Your browser does not support the video tag.
    </video>
</div>
<br/>

### Design Files

<details>
<summary>Click to view</summary>

- [Extra Small (Size < 576px) and Small (Size >= 576px)](https://res.cloudinary.com/dpvbaiyus/image/upload/v1719298856/search-destination2-mini_xj93qw.png)
- [Medium (Size >= 768px), Large (Size >= 992px) and Extra Large (Size >= 1200px)](https://res.cloudinary.com/dpvbaiyus/image/upload/v1719298857/search-destination2-big_qzwixm.png)
- [Medium (Size >= 768px), Large (Size >= 992px) and Extra Large (Size >= 1200px)](https://res.cloudinary.com/dpvbaiyus/image/upload/v1719298857/search-destination2-small_vtpp1p.png)

</details>

### Set Up Instructions

<details>
<summary>Click to view</summary>

- Download dependencies by running `npm install`
- Start up the app using `npm run dev`
</details>

### Completion Instructions

<details>
<summary>Functionality to be added</summary>
<br/>

The app must have the following functionalities

- Initially, all destinations in the `destinationsList` should be displayed
- `Search Input`:
  - Filter destinations based on the value entered in the search input.
  - Display only the destinations whose names contain the entered value,
    case-insensitive.
- `Category Dropdown:`
  - Populate the dropdown with destination state names
  - Include an `All` option in the dropdown to display all destinations.
- `Category Selection:`
  - When a user selects a destination state from the category dropdown:
    - Display only the destinations corresponding to the selected state.
  - When `All` is selected:
    - Display all destinations from the destinationsList.
- `Combined Filtering:`
  - Ensure that both category selection and search input filters work together.

</details>

<details>
<summary>Implementation Files</summary>
<br/>

Use these files to complete the implementation:

- `src/components/Destination/index.jsx`
- `src/components/Destination/index.css`
- `src/components/DestinationItem/index.jsx`
- `src/components/DestinationItem/index.css`
- `src/main.jsx`
- `src/actions/destinationActions.js`
- `src/reducers/destinationReducer.js`
- `src/reducers/categoryReducers.js`
- `src/App.jsx`
</details>

### Important Note

<details>
<summary>Click to view</summary>

<br/>

**The following instructions are required for the tests to pass**

- The search for the destination should be case insensitive. You can use the
  `toLowerCase` method to convert a string into lower case letters.

  ```js
  const text = 'Learn JavaScript'
  console.log(text.toLowerCase()) // learn javascript
  ```

- Each `DestinationItem` should have an HTML image element with `alt` attribute
  value as the value of the key **name** in `destinationsList`

</details>

### Resources

<details>
<summary>Image URLs</summary>

- [https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png](https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png)
  alt should be **search icon**

</details>

<details>
<summary>Colors</summary>

<br/>

<div style="background-color: #f8f9fa; width: 150px; padding: 10px; color: black">Hex: #f8f9fa</div>
<div style="background-color: #a1c4fd; width: 150px; padding: 10px; color:black">Hex: #a1c4fd</div>
<div style="background-color: #252627; width: 150px; padding: 10px; color: white">Hex: #252627</div>
<div style="background-color:#f1f5f9; width: 150px; padding: 10px; color: black">Hex: #f1f5f9</div>
<div style="background-color: #ffffff; width: 150px; padding: 10px; color: black">Hex: #ffffff</div>
<div style="background-color:#000000; width: 150px; padding: 10px; color: white">Hex: #000000</div>
<div style="background-color:#1e293b; width: 150px; padding: 10px; color: white">Hex: #1e293b</div>
<div style="background-color:#3b82f6; width: 150px; padding: 10px; color: white">Hex: #3b82f6</div>

</details>

<details>
<summary>Font-families</summary>

- Roboto
- Open Sans

</details>

> ### _Things to Keep in Mind_
>
> - All components you implement should go in the `src/components` directory.
> - Don't change the component folder names as those are the files being
>   imported into the tests.
> - **Do not remove the pre-filled code**
> - Want to quickly review some of the concepts you’ve been learning? Take a
>   look at the Cheat Sheets.
