import{j as e}from"./iframe-rrSocka_.js";import{T as o,f as h,a as d,b as r,c as n,d as i,e as a,g as T}from"./table-CWZfZnN0.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";const b=[{name:"Oats",amount:"450 g",cost:"€0.81"},{name:"Water",amount:"520 g",cost:"€0.01"},{name:"Rapeseed oil",amount:"25 g",cost:"€0.06"},{name:"Sea salt",amount:"5 g",cost:"€0.01"}],f={title:"Design System Package/Table",component:o,parameters:{controls:{include:["children"]},docs:{description:{component:"Table uses the `--group-datagrid-*` family. Hover a row to see `--group-datagrid-color-fill-row-hover`. The selected Water row keeps `--group-datagrid-color-fill-row-selected` when hovered."}}},args:{children:"Ingredients per 1 kg batch"},argTypes:{children:{control:"text",name:"caption"}},render:({children:c,...p})=>e.jsxs(o,{...p,children:[e.jsx(h,{children:c}),e.jsx(d,{children:e.jsxs(r,{children:[e.jsx(n,{children:"Ingredient"}),e.jsx(n,{children:"Amount"}),e.jsx(n,{children:"Cost"})]})}),e.jsx(i,{children:b.map((s,m)=>e.jsxs(r,{selected:m===1,children:[e.jsx(a,{children:s.name}),e.jsx(a,{children:s.amount}),e.jsx(a,{children:s.cost})]},s.name))}),e.jsx(T,{children:e.jsxs(r,{children:[e.jsx(a,{colSpan:2,children:"Total"}),e.jsx(a,{children:"€0.89"})]})})]})},l={},t={parameters:{docs:{description:{story:"Grouped rows keep the recessed fill. Static rows keep their resting fill. Neither adds a hover cue. Density sets the vertical padding of data cells only."}}},render:()=>e.jsxs(o,{"aria-label":"Ingredients and documents",children:[e.jsx(d,{children:e.jsxs(r,{variant:"grouped",children:[e.jsx(n,{children:"Name"}),e.jsx(n,{children:"Type"})]})}),e.jsxs(i,{children:[e.jsxs(r,{density:"regular",children:[e.jsx(a,{children:"Oats"}),e.jsx(a,{children:"Ingredient"})]}),e.jsxs(r,{variant:"grouped",density:"compact",children:[e.jsx(a,{children:"Specification.pdf"}),e.jsx(a,{children:"Document"})]}),e.jsx(r,{variant:"static",density:"compact",children:e.jsx(a,{colSpan:2,children:"One linked document"})})]})]})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Grouped rows keep the recessed fill. Static rows keep their resting fill. Neither adds a hover cue. Density sets the vertical padding of data cells only."
      }
    }
  },
  render: () => <Table aria-label="Ingredients and documents">
      <TableHeader>
        <TableRow variant="grouped">
          <TableHead>Name</TableHead>
          <TableHead>Type</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow density="regular">
          <TableCell>Oats</TableCell>
          <TableCell>Ingredient</TableCell>
        </TableRow>
        <TableRow variant="grouped" density="compact">
          <TableCell>Specification.pdf</TableCell>
          <TableCell>Document</TableCell>
        </TableRow>
        <TableRow variant="static" density="compact">
          <TableCell colSpan={2}>One linked document</TableCell>
        </TableRow>
      </TableBody>
    </Table>
}`,...t.parameters?.docs?.source}}};const w=["Playground","GroupedRows"];export{t as GroupedRows,l as Playground,w as __namedExportsOrder,f as default};
