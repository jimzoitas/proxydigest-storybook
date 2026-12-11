import{j as e}from"./iframe-B4BdfQBA.js";import{D as o}from"./DocumentTypeBadge-C5hM2SXs.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const l={title:"Product examples/Documents/Document type badge",component:o,parameters:{layout:"centered"}},t={render:()=>e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"File"}),e.jsx("th",{children:"Table row"}),e.jsx("th",{children:"Detail header"})]})}),e.jsx("tbody",{children:["Report.pdf","Data.xlsx","Notes.txt","Photo.png","Archive.zip","untitled"].map(r=>e.jsxs("tr",{children:[e.jsx("th",{scope:"row",children:r}),e.jsx("td",{children:e.jsx(o,{fileName:r})}),e.jsx("td",{children:e.jsx(o,{fileName:r,size:"lg"})})]},r))})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <table>
      <thead>
        <tr>
          <th>File</th>
          <th>Table row</th>
          <th>Detail header</th>
        </tr>
      </thead>
      <tbody>
        {["Report.pdf", "Data.xlsx", "Notes.txt", "Photo.png", "Archive.zip", "untitled"].map(fileName => <tr key={fileName}>
            <th scope="row">{fileName}</th>
            <td>
              <DocumentTypeBadge fileName={fileName} />
            </td>
            <td>
              <DocumentTypeBadge fileName={fileName} size="lg" />
            </td>
          </tr>)}
      </tbody>
    </table>
}`,...t.parameters?.docs?.source},description:{story:"Use Storybook’s colour-scheme control to review the same file types in dark mode.",...t.parameters?.docs?.description}}};const c=["FileTypes"];export{t as FileTypes,c as __namedExportsOrder,l as default};
