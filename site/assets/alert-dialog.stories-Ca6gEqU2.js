import{j as e}from"./iframe-V06HJdK_.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-DWvkNvUc.js";import{B as i}from"./button-Dj1pU9Cy.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-Bb4UTjUR.js";import"./DialogTrigger-BPrgHBQ5.js";import"./useIsoLayoutEffect-t8Dv-PTp.js";import"./useRenderElement-BlP6vld-.js";import"./useOpenInteractionType-DgLQXPun.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-kkpHo-pI.js";import"./useOnMount-DZvbq-zy.js";import"./useAnimationFrame-CR9wg-Qk.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-WgN2Loua.js";import"./index-CWz8S3mx.js";import"./index-AWjvUj55.js";import"./reason-parts-DIkCOB6o.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-ZzMua6RU.js";import"./with-selector-C746CyUb.js";import"./useValueAsRef-BlcKJec_.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-D8VLIvXn.js";import"./useOpenChangeComplete-BnjwVmJV.js";import"./useTransitionStatus-BU44-aeI.js";import"./useValueChanged-B5GCCfOF.js";import"./store-INJir0Sv.js";import"./useButton-ERvNOMVz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BZcoGFV5.js";import"./composite-DrRmP47D.js";import"./inertValue-CXa8bl6j.js";import"./usePopupHandleStore-CzVtlqgG.js";import"./indicator-CDXQtxwV.js";import"./Button-r3vrc-BQ.js";import"./loader-circle-5BCGmSfJ.js";import"./createLucideIcon-DPWUeVTS.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: ({
    title,
    description
  }) => <AlertDialog defaultOpen>
      <AlertDialogTrigger render={<Button emphasis="secondary" />}>
        Open alert
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button />}>Keep editing</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <AlertDialog defaultOpen>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete recipe?</AlertDialogTitle>
          <AlertDialogDescription>
            This removes the recipe and its versions. It can't be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button emphasis="secondary" />}>
            Cancel
          </AlertDialogClose>
          <AlertDialogClose render={<Button intent="destructive" />}>
            Delete
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
}`,...t.parameters?.docs?.source}}};const le=["Playground","Destructive"];export{t as Destructive,r as Playground,le as __namedExportsOrder,oe as default};
