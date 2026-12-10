## Table Product

### Directly used components

`syn-button`, `syn-icon`

### Directly used styles

`syn-table-cell`, `syn-table`

```html
<div id="product-table">
  <table class="syn-table--default">
    <thead>
      <tr>
        <th class="syn-table-cell--shadow-end shadow-cell">Product</th>
        <th>Availability</th>
        <th>Earliest delivery</th>
        <th></th>
        <th>Unit Price</th>
        <th>Total Price</th>
        <th></th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="syn-table-cell--shadow-end shadow-cell">
          <div class="product-cell">
            <img
              class="product-image"
              src="https://synergy-design-system.github.io/card-example.jpg"
              alt="Multiple persons having lunch in SICK Academy"
            />
            <div>
              <div>Product details</div>
              <div class="product-name">Product Name</div>
              <div>Part no. XXXXXXX</div>
            </div>
          </div>
        </td>
        <td>
          <div class="availability">
            <syn-icon class="check_icon" name="check_circle_outline"></syn-icon>
            available
          </div>
        </td>
        <td>2024-12-12</td>
        <td>
          <div class="price">
            <div>List price:</div>
            <div>Your net price:</div>
          </div>
        </td>
        <td>
          <div class="price">
            <div>106,00 €</div>
            <div>96,00 €</div>
          </div>
        </td>
        <td>
          <div class="price">
            <div>318,00 €</div>
            <div>288,00 €</div>
          </div>
        </td>
        <td>
          <syn-button variant="text" size="small">
            <syn-icon name="edit"></syn-icon>
          </syn-button>
          <syn-button variant="text" size="small">
            <syn-icon name="delete_outline"></syn-icon>
          </syn-button>
        </td>
        <td>
          <syn-button variant="filled" size="small">
            <syn-icon slot="prefix" name="shopping_cart"></syn-icon>
            Add to cart
          </syn-button>
          <syn-button variant="text" size="small">
            <syn-icon slot="suffix" name="keyboard_arrow_right"></syn-icon>
            Request quote
          </syn-button>
        </td>
      </tr>

      <tr>
        <td class="syn-table-cell--shadow-end shadow-cell">
          <div class="product-cell">
            <img
              class="product-image"
              src="https://synergy-design-system.github.io/card-example.jpg"
              alt="Multiple persons having lunch in SICK Academy"
            />
            <div>
              <div>Product details</div>
              <div class="product-name">Product Name</div>
              <div>Part no. XXXXXXX</div>
            </div>
          </div>
        </td>
        <td>
          <div class="availability">
            <syn-icon class="check_icon" name="check_circle_outline"></syn-icon>
            available
          </div>
        </td>
        <td>2024-12-12</td>
        <td>
          <div class="price">
            <div>List price:</div>
            <div>Your net price:</div>
          </div>
        </td>
        <td>
          <div class="price">
            <div>106,00 €</div>
            <div>96,00 €</div>
          </div>
        </td>
        <td>
          <div class="price">
            <div>318,00 €</div>
            <div>288,00 €</div>
          </div>
        </td>
        <td>
          <syn-button variant="text" size="small">
            <syn-icon name="edit"></syn-icon>
          </syn-button>
          <syn-button variant="text" size="small">
            <syn-icon name="delete_outline"></syn-icon>
          </syn-button>
        </td>
        <td>
          <syn-button variant="filled" size="small">
            <syn-icon slot="prefix" name="shopping_cart"></syn-icon>
            Add to cart
          </syn-button>
          <syn-button variant="text" size="small">
            <syn-icon slot="suffix" name="keyboard_arrow_right"></syn-icon>
            Request quote
          </syn-button>
        </td>
      </tr>

      <tr>
        <td class="syn-table-cell--shadow-end shadow-cell">
          <div class="product-cell">
            <img
              class="product-image"
              src="https://synergy-design-system.github.io/card-example.jpg"
              alt="Multiple persons having lunch in SICK Academy"
            />
            <div>
              <div>Product details</div>
              <div class="product-name">Product Name</div>
              <div>Part no. XXXXXXX</div>
            </div>
          </div>
        </td>
        <td>
          <div class="availability">
            <syn-icon class="check_icon" name="check_circle_outline"></syn-icon>
            available
          </div>
        </td>
        <td>2024-12-12</td>
        <td>
          <div class="price">
            <div>List price:</div>
            <div>Your net price:</div>
          </div>
        </td>
        <td>
          <div class="price">
            <div>106,00 €</div>
            <div>96,00 €</div>
          </div>
        </td>
        <td>
          <div class="price">
            <div>318,00 €</div>
            <div>288,00 €</div>
          </div>
        </td>
        <td>
          <syn-button variant="text" size="small">
            <syn-icon name="edit"></syn-icon>
          </syn-button>
          <syn-button variant="text" size="small">
            <syn-icon name="delete_outline"></syn-icon>
          </syn-button>
        </td>
        <td>
          <syn-button variant="filled" size="small">
            <syn-icon slot="prefix" name="shopping_cart"></syn-icon>
            Add to cart
          </syn-button>
          <syn-button variant="text" size="small">
            <syn-icon slot="suffix" name="keyboard_arrow_right"></syn-icon>
            Request quote
          </syn-button>
        </td>
      </tr>

      <tr>
        <td class="syn-table-cell--shadow-end shadow-cell">
          <div class="product-cell">
            <img
              class="product-image"
              src="https://synergy-design-system.github.io/card-example.jpg"
              alt="Multiple persons having lunch in SICK Academy"
            />
            <div>
              <div>Product details</div>
              <div class="product-name">Product Name</div>
              <div>Part no. XXXXXXX</div>
            </div>
          </div>
        </td>
        <td>
          <div class="availability">
            <syn-icon class="check_icon" name="check_circle_outline"></syn-icon>
            available
          </div>
        </td>
        <td>2024-12-12</td>
        <td>
          <div class="price">
            <div>List price:</div>
            <div>Your net price:</div>
          </div>
        </td>
        <td>
          <div class="price">
            <div>106,00 €</div>
            <div>96,00 €</div>
          </div>
        </td>
        <td>
          <div class="price">
            <div>318,00 €</div>
            <div>288,00 €</div>
          </div>
        </td>
        <td>
          <syn-button variant="text" size="small">
            <syn-icon name="edit"></syn-icon>
          </syn-button>
          <syn-button variant="text" size="small">
            <syn-icon name="delete_outline"></syn-icon>
          </syn-button>
        </td>
        <td>
          <syn-button variant="filled" size="small">
            <syn-icon slot="prefix" name="shopping_cart"></syn-icon>
            Add to cart
          </syn-button>
          <syn-button variant="text" size="small">
            <syn-icon slot="suffix" name="keyboard_arrow_right"></syn-icon>
            Request quote
          </syn-button>
        </td>
      </tr>

      <tr>
        <td class="syn-table-cell--shadow-end shadow-cell">
          <div class="product-cell">
            <img
              class="product-image"
              src="https://synergy-design-system.github.io/card-example.jpg"
              alt="Multiple persons having lunch in SICK Academy"
            />
            <div>
              <div>Product details</div>
              <div class="product-name">Product Name</div>
              <div>Part no. XXXXXXX</div>
            </div>
          </div>
        </td>
        <td>
          <div class="availability">
            <syn-icon class="check_icon" name="check_circle_outline"></syn-icon>
            available
          </div>
        </td>
        <td>2024-12-12</td>
        <td>
          <div class="price">
            <div>List price:</div>
            <div>Your net price:</div>
          </div>
        </td>
        <td>
          <div class="price">
            <div>106,00 €</div>
            <div>96,00 €</div>
          </div>
        </td>
        <td>
          <div class="price">
            <div>318,00 €</div>
            <div>288,00 €</div>
          </div>
        </td>
        <td>
          <syn-button variant="text" size="small">
            <syn-icon name="edit"></syn-icon>
          </syn-button>
          <syn-button variant="text" size="small">
            <syn-icon name="delete_outline"></syn-icon>
          </syn-button>
        </td>
        <td>
          <syn-button variant="filled" size="small">
            <syn-icon slot="prefix" name="shopping_cart"></syn-icon>
            Add to cart
          </syn-button>
          <syn-button variant="text" size="small">
            <syn-icon slot="suffix" name="keyboard_arrow_right"></syn-icon>
            Request quote
          </syn-button>
        </td>
      </tr>
    </tbody>
  </table>
</div>
<script type="module">
  const scrollableTable = document.getElementById("product-table");
  const shadowCells = scrollableTable.querySelectorAll(
    ".syn-table-cell--shadow-end",
  );

  scrollableTable.addEventListener("scroll", () => {
    shadowCells.forEach((shadowCell) => {
      if (scrollableTable.scrollLeft === 0) {
        shadowCell.classList.remove("syn-table-cell--shadow-active");
      } else {
        shadowCell.classList.add("syn-table-cell--shadow-active");
      }
    });
  });

  scrollableTable.scrollLeft = 20;
</script>
<style>
  #product-table {
    overflow-y: auto;
    width: 900px;
  }

  #product-table .shadow-cell {
    position: sticky;
    z-index: 1;
    left: 0;
  }

  #product-table td {
    min-width: 100px;
  }

  .product-image {
    height: var(--syn-spacing-3x-large);
    width: var(--syn-spacing-3x-large);
    object-fit: cover;
  }

  .product-cell {
    display: flex;
    flex-direction: row;
    font: var(--syn-body-x-small-regular);
    gap: var(--syn-spacing-medium);
    width: 230px;
  }

  .product-name {
    color: var(--syn-color-primary-600);
    font: var(--syn-body-medium-semibold);
  }

  .availability {
    display: flex;
    align-items: center;
    gap: var(--syn-spacing-2x-small);
  }

  .check_icon {
    font-size: var(--syn-font-size-medium);
    color: var(--syn-color-success-600);
  }

  .price {
    display: flex;
    flex-direction: column;
    gap: var(--syn-spacing-2x-small);
  }

  .price :nth-child(2) {
    font: var(--syn-body-small-semibold);
  }
</style>
```
