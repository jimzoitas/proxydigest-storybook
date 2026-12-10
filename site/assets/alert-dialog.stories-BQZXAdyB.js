import{j as e}from"./iframe-BHTM7ICb.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-Di9W-zQM.js";import{B as i}from"./button-BGBWeV10.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-cABiJl3a.js";import"./DialogTrigger-DZ4cBQRw.js";import"./useIsoLayoutEffect-DWYTXfjy.js";import"./useRenderElement-DAc_evNv.js";import"./useOpenInteractionType-BE8N5s9f.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DTNTl38g.js";import"./useOnMount-D8dnaa7J.js";import"./useAnimationFrame-BWFXTg9O.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-j6EUT8N4.js";import"./index-c-KpwwTE.js";import"./index-BHnBPLL_.js";import"./reason-parts-rs4Ho6Q4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BNECF3LD.js";import"./with-selector-B-uzoqSb.js";import"./useValueAsRef-CRQZ4rPz.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BZS18lq2.js";import"./useOpenChangeComplete-BakFGN74.js";import"./useTransitionStatus-gFK3WbZy.js";import"./useValueChanged-BumPvHZR.js";import"./store-Da_0VK7u.js";import"./useButton-DE3X1SSh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DWTfcxuz.js";import"./composite-DrRmP47D.js";import"./inertValue-1sdK9tIp.js";import"./usePopupHandleStore-B8Si4Gct.js";import"./indicator-D-FILi-d.js";import"./Button-DhaVe3Pc.js";import"./loader-circle-Dr6-wuvG.js";import"./createLucideIcon-Dyjsqi2X.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
