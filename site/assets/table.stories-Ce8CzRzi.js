import{j as e,r as j}from"./iframe-AF4kJqu_.js";import{T as c,f as g,a as b,b as s,c as n,d as T,e as r,g as y}from"./table-z9a4K7xA.js";import{C as w}from"./checkbox-CFQM5Ocf.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                 */import"./minus-Bw7zUwrg.js";import"./createLucideIcon-7ofEo0Wx.js";import"./check-tb1J-awb.js";import"./CheckboxIndicator-B25zXwEh.js";import"./useRenderElement-CePFMshw.js";import"./useControlled-D4aOkrKb.js";import"./useIsoLayoutEffect-DQ0nsoyW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-CdyLbwzB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-D0trDaS2.js";import"./reason-parts-DrmVkHel.js";import"./useSetFieldFocused-r6g2nYHp.js";import"./FieldItemContext-DhB7nUqA.js";import"./useAriaLabelledBy-BpALfKTw.js";import"./useValueChanged-D2tqD1QZ.js";import"./useOpenChangeComplete-BRS0_6A_.js";import"./index-C6pATyET.js";import"./index-DgB5QacE.js";import"./useAnimationFrame-Dok3afgw.js";import"./useOnMount-BozFzCOn.js";import"./useTransitionStatus-B3tct9_w.js";const C=[{name:"Oats",amount:"450 g",cost:"€0.81"},{name:"Water",amount:"520 g",cost:"€0.01"},{name:"Rapeseed oil",amount:"25 g",cost:"€0.06"},{name:"Sea salt",amount:"5 g",cost:"€0.01"}],ee={title:"Design System Package/Table",component:c,parameters:{controls:{include:["children"]},docs:{description:{component:"Table uses the `--group-datagrid-*` family. Hover a row to see `--group-datagrid-color-fill-row-hover`. The selected Water row keeps `--group-datagrid-color-fill-row-selected` when hovered."}}},args:{children:"Ingredients per 1 kg batch"},argTypes:{children:{control:"text",name:"caption"}},render:({children:t,...u})=>e.jsxs(c,{...u,children:[e.jsx(g,{children:t}),e.jsx(b,{children:e.jsxs(s,{children:[e.jsx(n,{children:"Ingredient"}),e.jsx(n,{children:"Amount"}),e.jsx(n,{children:"Cost"})]})}),e.jsx(T,{children:C.map((a,l)=>e.jsxs(s,{selected:l===1,children:[e.jsx(r,{children:a.name}),e.jsx(r,{children:a.amount}),e.jsx(r,{children:a.cost})]},a.name))}),e.jsx(y,{children:e.jsxs(s,{children:[e.jsx(r,{colSpan:2,children:"Total"}),e.jsx(r,{children:"€0.89"})]})})]})},p={},m={parameters:{docs:{description:{story:"Grouped rows keep the recessed fill. Static rows keep their resting fill. Neither adds a hover cue. Density sets the vertical padding of data cells only."}}},render:()=>e.jsxs(c,{"aria-label":"Ingredients and documents",children:[e.jsx(b,{children:e.jsxs(s,{variant:"grouped",children:[e.jsx(n,{children:"Name"}),e.jsx(n,{children:"Type"})]})}),e.jsxs(T,{children:[e.jsxs(s,{density:"regular",children:[e.jsx(r,{children:"Oats"}),e.jsx(r,{children:"Ingredient"})]}),e.jsxs(s,{variant:"grouped",density:"compact",children:[e.jsx(r,{children:"Specification.pdf"}),e.jsx(r,{children:"Document"})]}),e.jsx(s,{variant:"static",density:"compact",children:e.jsx(r,{colSpan:2,children:"One linked document"})})]})]})};function S(){const[t,u]=j.useState(["Oats"]);return e.jsxs(c,{containerClassName:"pf-table-story-compare","aria-label":"Compare recipes",children:[e.jsx(b,{sticky:!0,children:e.jsxs(s,{children:[e.jsx(n,{children:"Recipe"}),e.jsx(n,{children:"State"})]})}),e.jsx(T,{children:["Oats","Granola","Apple","Berry","Lemon","Almond","Peach","Plum"].map(a=>{const l=t.includes(a),x=!l&&t.length>=2;return e.jsxs(s,{interactive:!0,selected:l,"aria-disabled":x||void 0,onClick:o=>{const d=o.currentTarget.querySelector("[role=checkbox]");d?.focus(),d?.click()},children:[e.jsxs(r,{children:[e.jsx(w,{size:"small","aria-label":a,checked:l,disabled:x,onClick:o=>o.stopPropagation(),onCheckedChange:o=>u(o?[...t,a]:t.filter(d=>d!==a))})," ",a]}),e.jsx(r,{children:l?"Selected":x?"Limit reached":"Ready"})]},a)})})]})}const i={render:()=>e.jsx(S,{})},h={render:()=>e.jsxs(c,{children:[e.jsx(b,{recessed:!0,children:e.jsxs(s,{children:[e.jsx(n,{children:"Nutrient"}),e.jsx(n,{children:"Per 100 g"})]})}),e.jsx(T,{children:e.jsxs(s,{children:[e.jsx(r,{children:"Protein"}),e.jsx(r,{children:"12 g"})]})})]})};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <SelectionPreview />
}`,...i.parameters?.docs?.source},description:{story:"Select up to two recipes. Each checkbox owns keyboard activation.",...i.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <Table>
      <TableHeader recessed>
        <TableRow>
          <TableHead>Nutrient</TableHead>
          <TableHead>Per 100 g</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Protein</TableCell>
          <TableCell>12 g</TableCell>
        </TableRow>
      </TableBody>
    </Table>
}`,...h.parameters?.docs?.source}}};const re=["Playground","GroupedRows","StickySelection","RecessedHeading"];export{m as GroupedRows,p as Playground,h as RecessedHeading,i as StickySelection,re as __namedExportsOrder,ee as default};
