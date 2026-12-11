import{j as e}from"./iframe-BaHxLDyn.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-6EEdhAwg.js";import{B as i}from"./button-DOpyNWxF.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-BeWOAlfX.js";import"./DialogTrigger-4ZKSmV6t.js";import"./useIsoLayoutEffect-Btq2XAFZ.js";import"./useRenderElement-hxtVL_gF.js";import"./useOpenInteractionType-C6a26OTB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BwWqXscp.js";import"./useOnMount-SNFFyrO6.js";import"./useAnimationFrame-BKGXsTmX.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CquZl_lo.js";import"./index-CgrjELQy.js";import"./index-7y2eobVw.js";import"./reason-parts-B-TgRDaL.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-9JMMWinK.js";import"./with-selector-CkzY2M-7.js";import"./useValueAsRef-lMeEonKZ.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DArZkkog.js";import"./useOpenChangeComplete-DmfzNaV9.js";import"./useTransitionStatus-CoVTcmVX.js";import"./useValueChanged-028Mc-Gg.js";import"./store-B80gjRQ5.js";import"./useButton-DuY-3va6.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BGsVXsQm.js";import"./composite-DrRmP47D.js";import"./inertValue-rAut5wia.js";import"./usePopupHandleStore-DFXdpWZG.js";import"./indicator-CwlPJxjo.js";import"./Button-4a-wU9PJ.js";import"./loader-circle-B8cPouG_.js";import"./createLucideIcon-D025h-zU.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
