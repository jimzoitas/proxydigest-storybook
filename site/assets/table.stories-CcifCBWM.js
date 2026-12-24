import{j as e,r as w}from"./iframe-DHcDB0YW.js";import{T as t,f as y,a as h,b as r,c as n,d as b,e as a,g as C}from"./table-D0ZXYyXi.js";import{C as R}from"./checkbox-CuBTHsk0.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                 */import"./minus-3y_pL3_K.js";import"./createLucideIcon-BasMycqt.js";import"./check-BCEkTAdQ.js";import"./CheckboxIndicator-Dhl1Tmve.js";import"./useRenderElement-DOmKKNlb.js";import"./useControlled-6eABcNym.js";import"./useIsoLayoutEffect-BXm1TZes.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-DWp3Zw9Y.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CYJ716ff.js";import"./reason-parts-CyKaMdPu.js";import"./useSetFieldFocused-Fs8pf88D.js";import"./FieldItemContext-Bd4QFzy1.js";import"./useAriaLabelledBy-BPNsFBUa.js";import"./useValueChanged-B_pZsCdI.js";import"./useOpenChangeComplete-CTUAqlry.js";import"./index-B1RUuqpb.js";import"./index-B82iKqUg.js";import"./useAnimationFrame-C13GG-rO.js";import"./useOnMount-q0Dh6xEj.js";import"./useTransitionStatus-MXwWujfm.js";const j=[{name:"Oats",amount:"450 g",cost:"€0.81"},{name:"Water",amount:"520 g",cost:"€0.01"},{name:"Rapeseed oil",amount:"25 g",cost:"€0.06"},{name:"Sea salt",amount:"5 g",cost:"€0.01"}],ae={title:"Design System Package/Table",component:t,parameters:{controls:{include:["children","rowDensity"]},docs:{description:{component:"Table uses the `--group-datagrid-*` family. Hover a row to see `--group-datagrid-color-fill-row-hover`. The selected Water row keeps `--group-datagrid-color-fill-row-selected` when hovered."}}},args:{children:"Ingredients per 1 kg batch"},argTypes:{children:{control:"text",name:"caption"},rowDensity:{control:"inline-radio",options:["default","regular","compact","dense"],mapping:{default:void 0},name:"Row density"}},render:({children:s,rowDensity:d,...l})=>e.jsxs(t,{...l,children:[e.jsx(y,{children:s}),e.jsx(h,{children:e.jsxs(r,{density:d,children:[e.jsx(n,{children:"Ingredient"}),e.jsx(n,{children:"Amount"}),e.jsx(n,{children:"Cost"})]})}),e.jsx(b,{children:j.map((o,i)=>e.jsxs(r,{density:d,selected:i===1,children:[e.jsx(a,{children:o.name}),e.jsx(a,{children:o.amount}),e.jsx(a,{children:o.cost})]},o.name))}),e.jsx(C,{children:e.jsxs(r,{density:d,children:[e.jsx(a,{colSpan:2,children:"Total"}),e.jsx(a,{children:"€0.89"})]})})]})},u={},x={parameters:{docs:{description:{story:"Grouped rows keep the recessed fill. Static rows keep their resting fill. Neither adds a hover cue. Regular and compact adjust data-cell padding. Dense also sizes the row and aligns scoped headings with data cells."}}},render:()=>e.jsxs(t,{"aria-label":"Ingredients and documents",children:[e.jsx(h,{children:e.jsxs(r,{variant:"grouped",children:[e.jsx(n,{children:"Name"}),e.jsx(n,{children:"Type"})]})}),e.jsxs(b,{children:[e.jsxs(r,{density:"regular",children:[e.jsx(a,{children:"Oats"}),e.jsx(a,{children:"Ingredient"})]}),e.jsxs(r,{variant:"grouped",density:"compact",children:[e.jsx(a,{children:"Specification.pdf"}),e.jsx(a,{children:"Document"})]}),e.jsx(r,{variant:"static",density:"compact",children:e.jsx(a,{colSpan:2,children:"One linked document"})})]})]})};function H(){const[s,d]=w.useState(["Oats"]);return e.jsxs(t,{containerClassName:"pf-table-story-compare","aria-label":"Compare recipes",children:[e.jsx(h,{sticky:!0,children:e.jsxs(r,{children:[e.jsx(n,{children:"Recipe"}),e.jsx(n,{children:"State"})]})}),e.jsx(b,{children:["Oats","Granola","Apple","Berry","Lemon","Almond","Peach","Plum"].map(l=>{const o=s.includes(l),i=!o&&s.length>=2;return e.jsxs(r,{interactive:!0,selected:o,"aria-disabled":i||void 0,onClick:c=>{const T=c.currentTarget.querySelector("[role=checkbox]");T?.focus(),T?.click()},children:[e.jsxs(a,{children:[e.jsx(R,{size:"small","aria-label":l,checked:o,disabled:i,onClick:c=>c.stopPropagation(),onCheckedChange:c=>d(c?[...s,l]:s.filter(T=>T!==l))})," ",l]}),e.jsx(a,{children:o?"Selected":i?"Limit reached":"Ready"})]},l)})})]})}const p={render:()=>e.jsx(H,{})},g={render:()=>e.jsxs(t,{children:[e.jsx(h,{recessed:!0,children:e.jsxs(r,{children:[e.jsx(n,{children:"Nutrient"}),e.jsx(n,{children:"Per 100 g"})]})}),e.jsx(b,{children:e.jsxs(r,{children:[e.jsx(a,{children:"Protein"}),e.jsx(a,{children:"12 g"})]})})]})},m={parameters:{docs:{description:{story:"Set TableRow density to dense on the header and each body row. The 2rem minimum grows with content. Both TableHead and TableCell use 0.375rem vertical and 0.75rem horizontal padding. Preserve native column and row scopes."}}},render:()=>e.jsxs(t,{"aria-label":"Ingredient contributions",children:[e.jsx(h,{children:e.jsxs(r,{variant:"grouped",density:"dense",children:[e.jsx(n,{scope:"col",children:"Ingredient"}),e.jsx(n,{scope:"col",children:"In recipe"}),e.jsx(n,{scope:"col",children:"Cost"})]})}),e.jsx(b,{children:j.map(s=>e.jsxs(r,{density:"dense",children:[e.jsx(n,{scope:"row",children:s.name}),e.jsx(a,{children:s.amount}),e.jsx(a,{children:s.cost})]},s.name))})]})};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"{}",...u.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Grouped rows keep the recessed fill. Static rows keep their resting fill. Neither adds a hover cue. Regular and compact adjust data-cell padding. Dense also sizes the row and aligns scoped headings with data cells."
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
}`,...x.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <SelectionPreview />
}`,...p.parameters?.docs?.source},description:{story:"Select up to two recipes. Each checkbox owns keyboard activation.",...p.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Set TableRow density to dense on the header and each body row. The 2rem minimum grows with content. Both TableHead and TableCell use 0.375rem vertical and 0.75rem horizontal padding. Preserve native column and row scopes."
      }
    }
  },
  render: () => <Table aria-label="Ingredient contributions">
      <TableHeader>
        <TableRow variant="grouped" density="dense">
          <TableHead scope="col">Ingredient</TableHead>
          <TableHead scope="col">In recipe</TableHead>
          <TableHead scope="col">Cost</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {ROWS.map(row => <TableRow key={row.name} density="dense">
            <TableHead scope="row">{row.name}</TableHead>
            <TableCell>{row.amount}</TableCell>
            <TableCell>{row.cost}</TableCell>
          </TableRow>)}
      </TableBody>
    </Table>
}`,...m.parameters?.docs?.source},description:{story:"Use a dense heading and dense body rows together for short numeric breakdowns.",...m.parameters?.docs?.description}}};const re=["Playground","GroupedRows","StickySelection","RecessedHeading","DenseBreakdown"];export{m as DenseBreakdown,x as GroupedRows,u as Playground,g as RecessedHeading,p as StickySelection,re as __namedExportsOrder,ae as default};
