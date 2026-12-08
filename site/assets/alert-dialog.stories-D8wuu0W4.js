import{j as e}from"./iframe-PRbeaco5.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-B8Cj3hld.js";import{B as i}from"./button-C-cy1DA3.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-CYxiGl5F.js";import"./DialogTrigger-Ctjw62l4.js";import"./useIsoLayoutEffect-BY7vlNel.js";import"./useRenderElement-BiO2GhgR.js";import"./useOpenInteractionType-BRDdXRM2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CuNDBZ5I.js";import"./useOnMount-BpCq994W.js";import"./useAnimationFrame-CGM7pA9k.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DDk-dMBj.js";import"./index-C4Gi-GCc.js";import"./index-jo9OeEl_.js";import"./reason-parts-B-uZDyLN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Brz9BwYZ.js";import"./with-selector-BDARb9YH.js";import"./useValueAsRef-Lg8kfqFO.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CKsMIfhq.js";import"./useOpenChangeComplete-CCuOtL1o.js";import"./useTransitionStatus-Bciy_NVo.js";import"./useValueChanged-B3CaI0hi.js";import"./store-CavrCiL1.js";import"./useButton-BhexMqY1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CRbAULKe.js";import"./composite-DrRmP47D.js";import"./inertValue-DqWXrZBd.js";import"./usePopupHandleStore-DWMfKEuC.js";import"./indicator-oy3o4nPs.js";import"./Button-CkhdXyTE.js";import"./loader-circle-DNfQmgEq.js";import"./createLucideIcon-CrJ2zuZo.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
