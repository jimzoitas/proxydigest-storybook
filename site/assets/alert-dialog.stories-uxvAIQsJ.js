import{j as e}from"./iframe-Bh2O1w89.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-B0iDJOIM.js";import{B as i}from"./button-BO_qNTH3.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-Bwtap8GZ.js";import"./DialogTrigger-Ch5yMpwK.js";import"./useIsoLayoutEffect-Dnb_L8lt.js";import"./useRenderElement-Dnvfbt_9.js";import"./useOpenInteractionType-BHOq0OFA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CH00F4E0.js";import"./useOnMount-1PPtN531.js";import"./useAnimationFrame-DYP9xRPL.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BHlkIcrZ.js";import"./index-CFZp5eYp.js";import"./index-CsIYo0l3.js";import"./reason-parts-BD20FX2d.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DoDanc9w.js";import"./with-selector-CuPaWs_x.js";import"./useValueAsRef-DFM8tvXY.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-KU3ADvst.js";import"./useOpenChangeComplete-B4XpsXg-.js";import"./useTransitionStatus-DFxLnNGS.js";import"./useValueChanged-BjnZnRMI.js";import"./store-E_z9qDna.js";import"./useButton-BuKQ89sR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CWj62lck.js";import"./composite-DrRmP47D.js";import"./inertValue-BPBOGTVX.js";import"./usePopupHandleStore-OYLz2fFO.js";import"./indicator-DLBIv_z7.js";import"./Button-Dhdi1ZYP.js";import"./loader-circle-Qoqb8Kgv.js";import"./createLucideIcon-CgQKyCtd.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
