import{j as e,r as j}from"./iframe-DrVHGQTi.js";import{T as c,f as g,a as b,b as s,c as n,d as T,e as r,g as y}from"./table-7K4xErPV.js";import{C as w}from"./checkbox-BwNu9CJ0.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                 */import"./minus-BWEKXemR.js";import"./createLucideIcon-DOHvgQcE.js";import"./check-AmQ5LvWo.js";import"./CheckboxIndicator-BryRt921.js";import"./useRenderElement-BqAFaMvb.js";import"./useControlled-Cj7gOvEl.js";import"./useIsoLayoutEffect-DdFFTorP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-CqohSufa.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-VOMxHd2G.js";import"./reason-parts-KXV5NgUz.js";import"./useSetFieldFocused-2as7A0Qs.js";import"./FieldItemContext-DfS6WBOA.js";import"./useAriaLabelledBy-CJ6pQKFY.js";import"./useValueChanged-BmzHuZ4_.js";import"./useOpenChangeComplete-wVZLChxe.js";import"./index-Bn9Vl61y.js";import"./index-2KtG9tYN.js";import"./useAnimationFrame-DtCf9y7L.js";import"./useOnMount-8SjbiXHe.js";import"./useTransitionStatus-S3jYX3vo.js";const C=[{name:"Oats",amount:"450 g",cost:"€0.81"},{name:"Water",amount:"520 g",cost:"€0.01"},{name:"Rapeseed oil",amount:"25 g",cost:"€0.06"},{name:"Sea salt",amount:"5 g",cost:"€0.01"}],ee={title:"Design System Package/Table",component:c,parameters:{controls:{include:["children"]},docs:{description:{component:"Table uses the `--group-datagrid-*` family. Hover a row to see `--group-datagrid-color-fill-row-hover`. The selected Water row keeps `--group-datagrid-color-fill-row-selected` when hovered."}}},args:{children:"Ingredients per 1 kg batch"},argTypes:{children:{control:"text",name:"caption"}},render:({children:t,...u})=>e.jsxs(c,{...u,children:[e.jsx(g,{children:t}),e.jsx(b,{children:e.jsxs(s,{children:[e.jsx(n,{children:"Ingredient"}),e.jsx(n,{children:"Amount"}),e.jsx(n,{children:"Cost"})]})}),e.jsx(T,{children:C.map((a,l)=>e.jsxs(s,{selected:l===1,children:[e.jsx(r,{children:a.name}),e.jsx(r,{children:a.amount}),e.jsx(r,{children:a.cost})]},a.name))}),e.jsx(y,{children:e.jsxs(s,{children:[e.jsx(r,{colSpan:2,children:"Total"}),e.jsx(r,{children:"€0.89"})]})})]})},p={},m={parameters:{docs:{description:{story:"Grouped rows keep the recessed fill. Static rows keep their resting fill. Neither adds a hover cue. Density sets the vertical padding of data cells only."}}},render:()=>e.jsxs(c,{"aria-label":"Ingredients and documents",children:[e.jsx(b,{children:e.jsxs(s,{variant:"grouped",children:[e.jsx(n,{children:"Name"}),e.jsx(n,{children:"Type"})]})}),e.jsxs(T,{children:[e.jsxs(s,{density:"regular",children:[e.jsx(r,{children:"Oats"}),e.jsx(r,{children:"Ingredient"})]}),e.jsxs(s,{variant:"grouped",density:"compact",children:[e.jsx(r,{children:"Specification.pdf"}),e.jsx(r,{children:"Document"})]}),e.jsx(s,{variant:"static",density:"compact",children:e.jsx(r,{colSpan:2,children:"One linked document"})})]})]})};function S(){const[t,u]=j.useState(["Oats"]);return e.jsxs(c,{containerClassName:"pf-table-story-compare","aria-label":"Compare recipes",children:[e.jsx(b,{sticky:!0,children:e.jsxs(s,{children:[e.jsx(n,{children:"Recipe"}),e.jsx(n,{children:"State"})]})}),e.jsx(T,{children:["Oats","Granola","Apple","Berry","Lemon","Almond","Peach","Plum"].map(a=>{const l=t.includes(a),x=!l&&t.length>=2;return e.jsxs(s,{interactive:!0,selected:l,"aria-disabled":x||void 0,onClick:o=>{const d=o.currentTarget.querySelector("[role=checkbox]");d?.focus(),d?.click()},children:[e.jsxs(r,{children:[e.jsx(w,{size:"small","aria-label":a,checked:l,disabled:x,onClick:o=>o.stopPropagation(),onCheckedChange:o=>u(o?[...t,a]:t.filter(d=>d!==a))})," ",a]}),e.jsx(r,{children:l?"Selected":x?"Limit reached":"Ready"})]},a)})})]})}const i={render:()=>e.jsx(S,{})},h={render:()=>e.jsxs(c,{children:[e.jsx(b,{recessed:!0,children:e.jsxs(s,{children:[e.jsx(n,{children:"Nutrient"}),e.jsx(n,{children:"Per 100 g"})]})}),e.jsx(T,{children:e.jsxs(s,{children:[e.jsx(r,{children:"Protein"}),e.jsx(r,{children:"12 g"})]})})]})};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
