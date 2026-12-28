import{j as e,r as y}from"./iframe-DKlsR6XM.js";import{T as d,f as C,a as b,b as a,c as n,d as T,e as r,g as R}from"./table-D-KIMtQ_.js";import{C as k}from"./checkbox-DkpU08FQ.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                 */import"./minus-KCY8YPVQ.js";import"./createLucideIcon-DBRTkUs4.js";import"./check-BIWe_Eha.js";import"./CheckboxIndicator-BIyBktQ0.js";import"./useRenderElement-CLiMMVEF.js";import"./useControlled-UKjQJeGo.js";import"./useIsoLayoutEffect-BnKAN8VM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-BoQA8JIE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-JUgFtSut.js";import"./reason-parts-B8-hUmJo.js";import"./useSetFieldFocused-BbdpcXJa.js";import"./FieldItemContext-tUx10jk_.js";import"./useAriaLabelledBy-ByN3rBbI.js";import"./useValueChanged-DMpA857U.js";import"./useOpenChangeComplete-COoYurnW.js";import"./index-GGqXh_l6.js";import"./index-348cnJUU.js";import"./useAnimationFrame-BrkQX-qO.js";import"./useOnMount-Blrq9ERs.js";import"./useTransitionStatus-Ccnanaop.js";const w=[{name:"Oats",amount:"450 g",cost:"€0.81"},{name:"Water",amount:"520 g",cost:"€0.01"},{name:"Rapeseed oil",amount:"25 g",cost:"€0.06"},{name:"Sea salt",amount:"5 g",cost:"€0.01"}],ae={title:"Design System Package/Table",component:d,parameters:{controls:{include:["children","size","rowDensity"]},docs:{description:{component:"Table uses the `--group-datagrid-*` family. Hover a row to see `--group-datagrid-color-fill-row-hover`. The selected Water row keeps `--group-datagrid-color-fill-row-selected` when hovered."}}},args:{children:"Ingredients per 1 kg batch"},argTypes:{children:{control:"text",name:"caption"},size:{control:"inline-radio",options:["default","compact"]},rowDensity:{control:"inline-radio",options:["default","regular","compact","dense"],mapping:{default:void 0},name:"Row density"}},render:({children:t,rowDensity:s,...i})=>e.jsxs(d,{...i,children:[e.jsx(C,{children:t}),e.jsx(b,{children:e.jsxs(a,{density:s,children:[e.jsx(n,{children:"Ingredient"}),e.jsx(n,{children:"Amount"}),e.jsx(n,{children:"Cost"})]})}),e.jsx(T,{children:w.map((o,c)=>e.jsxs(a,{density:s,selected:c===1,children:[e.jsx(r,{children:o.name}),e.jsx(r,{children:o.amount}),e.jsx(r,{children:o.cost})]},o.name))}),e.jsx(R,{children:e.jsxs(a,{density:s,children:[e.jsx(r,{colSpan:2,children:"Total"}),e.jsx(r,{children:"€0.89"})]})})]})},g={},x={parameters:{docs:{description:{story:"Grouped rows keep the recessed fill. Static rows keep their resting fill. Neither adds a hover cue. Regular and compact adjust data-cell padding. Dense also sizes the row and aligns scoped headings with data cells."}}},render:()=>e.jsxs(d,{"aria-label":"Ingredients and documents",children:[e.jsx(b,{children:e.jsxs(a,{variant:"grouped",children:[e.jsx(n,{children:"Name"}),e.jsx(n,{children:"Type"})]})}),e.jsxs(T,{children:[e.jsxs(a,{density:"regular",children:[e.jsx(r,{children:"Oats"}),e.jsx(r,{children:"Ingredient"})]}),e.jsxs(a,{variant:"grouped",density:"compact",children:[e.jsx(r,{children:"Specification.pdf"}),e.jsx(r,{children:"Document"})]}),e.jsx(a,{variant:"static",density:"compact",children:e.jsx(r,{colSpan:2,children:"One linked document"})})]})]})};function H(){const[t,s]=y.useState(["Oats"]);return e.jsxs(d,{containerClassName:"pf-table-story-compare","aria-label":"Compare recipes",children:[e.jsx(b,{sticky:!0,children:e.jsxs(a,{children:[e.jsx(n,{children:"Recipe"}),e.jsx(n,{children:"State"})]})}),e.jsx(T,{children:["Oats","Granola","Apple","Berry","Lemon","Almond","Peach","Plum"].map(i=>{const o=t.includes(i),c=!o&&t.length>=2;return e.jsxs(a,{interactive:!0,selected:o,"aria-disabled":c||void 0,onClick:p=>{const u=p.currentTarget.querySelector("[role=checkbox]");u?.focus(),u?.click()},children:[e.jsxs(r,{children:[e.jsx(k,{size:"small","aria-label":i,checked:o,disabled:c,onClick:p=>p.stopPropagation(),onCheckedChange:p=>s(p?[...t,i]:t.filter(u=>u!==i))})," ",i]}),e.jsx(r,{children:o?"Selected":c?"Limit reached":"Ready"})]},i)})})]})}const m={render:()=>e.jsx(H,{})},j={render:()=>e.jsxs(d,{children:[e.jsx(b,{recessed:!0,children:e.jsxs(a,{children:[e.jsx(n,{children:"Nutrient"}),e.jsx(n,{children:"Per 100 g"})]})}),e.jsx(T,{children:e.jsxs(a,{children:[e.jsx(r,{children:"Protein"}),e.jsx(r,{children:"12 g"})]})})]})},l={parameters:{docs:{description:{story:"Set TableRow density to dense on the header and each body row. The 2rem minimum grows with content. Both TableHead and TableCell use 0.375rem vertical and 0.75rem horizontal padding. Preserve native column and row scopes."}}},render:({size:t})=>e.jsxs(d,{"aria-label":"Ingredient contributions",size:t,children:[e.jsx(b,{children:e.jsxs(a,{variant:"grouped",density:"dense",children:[e.jsx(n,{scope:"col",children:"Ingredient"}),e.jsx(n,{scope:"col",children:"In recipe"}),e.jsx(n,{scope:"col",children:"Cost"})]})}),e.jsx(T,{children:w.map(s=>e.jsxs(a,{density:"dense",children:[e.jsx(n,{scope:"row",children:s.name}),e.jsx(r,{children:s.amount}),e.jsx(r,{children:s.cost})]},s.name))})]})},h={...l,args:{size:"compact"},parameters:{controls:{include:["size"]},docs:{description:{story:"Use the compact Table size for 0.75rem type, a 1rem line and 0.5rem inline cell padding. Dense TableRow spacing keeps the 2rem minimum. Header weight stays semibold. Columns can wrap and embedded controls retain their own sizes."}}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{}",...g.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <SelectionPreview />
}`,...m.parameters?.docs?.source},description:{story:"Select up to two recipes. Each checkbox owns keyboard activation.",...m.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Set TableRow density to dense on the header and each body row. The 2rem minimum grows with content. Both TableHead and TableCell use 0.375rem vertical and 0.75rem horizontal padding. Preserve native column and row scopes."
      }
    }
  },
  render: ({
    size
  }) => <Table aria-label="Ingredient contributions" size={size}>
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
}`,...l.parameters?.docs?.source},description:{story:"Use a dense heading and dense body rows together for short numeric breakdowns.",...l.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...DenseBreakdown,
  args: {
    size: "compact"
  },
  parameters: {
    controls: {
      include: ["size"]
    },
    docs: {
      description: {
        story: "Use the compact Table size for 0.75rem type, a 1rem line and 0.5rem inline cell padding. Dense TableRow spacing keeps the 2rem minimum. Header weight stays semibold. Columns can wrap and embedded controls retain their own sizes."
      }
    }
  }
}`,...h.parameters?.docs?.source},description:{story:"Numeric reports can use smaller text without affecting other tables or row density.",...h.parameters?.docs?.description}}};const ne=["Playground","GroupedRows","StickySelection","RecessedHeading","DenseBreakdown","CompactReport"];export{h as CompactReport,l as DenseBreakdown,x as GroupedRows,g as Playground,j as RecessedHeading,m as StickySelection,ne as __namedExportsOrder,ae as default};
