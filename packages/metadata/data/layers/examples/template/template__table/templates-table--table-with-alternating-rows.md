## Table With Alternating Rows

### Directly used components

`syn-button`, `syn-icon`

### Directly used styles

`syn-table`

```html
<table class="syn-table--alternating">
  <thead>
    <tr>
      <th class="">Name</th>
      <th class="">Customer</th>
      <th class="">Location</th>
      <th class="">Contract Start</th>
      <th class=""></th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td class="">Max Mustermann</td>
      <td class="">Muster AG</td>
      <td class="">Hamburg, Düsseldorf, Freiburg</td>
      <td class="">20.01.2023</td>
      <td class="buttons-cell">
        <syn-button variant="text" size="small">
          <syn-icon name="edit"></syn-icon>
        </syn-button>
        <syn-button variant="text" size="small">
          <syn-icon name="delete_outline"></syn-icon>
        </syn-button>
      </td>
    </tr>

    <tr>
      <td class="">Max Mustermann</td>
      <td class="">Muster AG</td>
      <td class="">Hamburg, Düsseldorf, Freiburg</td>
      <td class="">20.01.2023</td>
      <td class="buttons-cell">
        <syn-button variant="text" size="small">
          <syn-icon name="edit"></syn-icon>
        </syn-button>
        <syn-button variant="text" size="small">
          <syn-icon name="delete_outline"></syn-icon>
        </syn-button>
      </td>
    </tr>

    <tr>
      <td class="">Max Mustermann</td>
      <td class="">Muster AG</td>
      <td class="">Hamburg, Düsseldorf, Freiburg</td>
      <td class="">20.01.2023</td>
      <td class="buttons-cell">
        <syn-button variant="text" size="small">
          <syn-icon name="edit"></syn-icon>
        </syn-button>
        <syn-button variant="text" size="small">
          <syn-icon name="delete_outline"></syn-icon>
        </syn-button>
      </td>
    </tr>

    <tr>
      <td class="">Max Mustermann</td>
      <td class="">Muster AG</td>
      <td class="">Hamburg, Düsseldorf, Freiburg</td>
      <td class="">20.01.2023</td>
      <td class="buttons-cell">
        <syn-button variant="text" size="small">
          <syn-icon name="edit"></syn-icon>
        </syn-button>
        <syn-button variant="text" size="small">
          <syn-icon name="delete_outline"></syn-icon>
        </syn-button>
      </td>
    </tr>

    <tr>
      <td class="">Max Mustermann</td>
      <td class="">Muster AG</td>
      <td class="">Hamburg, Düsseldorf, Freiburg</td>
      <td class="">20.01.2023</td>
      <td class="buttons-cell">
        <syn-button variant="text" size="small">
          <syn-icon name="edit"></syn-icon>
        </syn-button>
        <syn-button variant="text" size="small">
          <syn-icon name="delete_outline"></syn-icon>
        </syn-button>
      </td>
    </tr>
  </tbody>
</table>
<style>
  .syn-table--alternating .buttons-cell {
    padding-top: var(--syn-spacing-2x-small);
    padding-bottom: var(--syn-spacing-2x-small);
    min-width: 76px;
  }
</style>
```
