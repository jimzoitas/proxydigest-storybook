import{j as e}from"./iframe-DHcDB0YW.js";import{C as t}from"./comparison-table-BvhXkZnh.js";import{a as c,b as r,c as s,d as i,e as l}from"./table-D0ZXYyXi.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";const n=[{name:"Oats",amount:"450 g",cost:"€0.81"},{name:"Water",amount:"520 g",cost:"€0.01"},{name:"Rapeseed oil",amount:"25 g",cost:"€0.06"},{name:"Sea salt",amount:"5 g",cost:"€0.01"}],w={title:"Design System Package/Table/Comparison",component:t,tags:["autodocs"],parameters:{docs:{description:{component:"Use a row header as the first cell to keep its label visible when scrolling through values."}}}},o={render:()=>e.jsxs(t,{"aria-label":"Batch ingredients",children:[e.jsx(c,{children:e.jsxs(r,{children:[e.jsx(s,{scope:"col",children:"Measure"}),n.map(a=>e.jsx(s,{scope:"col",children:a.name},a.name))]})}),e.jsxs(i,{children:[e.jsxs(r,{children:[e.jsx(s,{scope:"row",children:"Batch weight"}),n.map(a=>e.jsx(l,{children:a.amount},a.name))]}),e.jsxs(r,{selected:!0,children:[e.jsx(s,{scope:"row",children:"Cost"}),n.map(a=>e.jsx(l,{children:a.cost},a.name))]})]})]})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <ComparisonTable aria-label="Batch ingredients">
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Measure</TableHead>
          {ROWS.map(row => <TableHead key={row.name} scope="col">
              {row.name}
            </TableHead>)}
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">Batch weight</TableHead>
          {ROWS.map(row => <TableCell key={row.name}>{row.amount}</TableCell>)}
        </TableRow>
        <TableRow selected>
          <TableHead scope="row">Cost</TableHead>
          {ROWS.map(row => <TableCell key={row.name}>{row.cost}</TableCell>)}
        </TableRow>
      </TableBody>
    </ComparisonTable>
}`,...o.parameters?.docs?.source},description:{story:"In a narrow viewport the scoped row headings stay visible while the values scroll.",...o.parameters?.docs?.description}}};const u=["Comparison"];export{o as Comparison,u as __namedExportsOrder,w as default};
