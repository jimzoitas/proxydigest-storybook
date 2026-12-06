import{j as e}from"./iframe-C5hSGEMd.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-sVVRaVwp.js";import{B as i}from"./button-DwYqYCOp.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-BQ7Xcf_t.js";import"./DialogTrigger-BTzS0bzV.js";import"./useIsoLayoutEffect-sf6Ri0Ko.js";import"./useRenderElement-91sbfstb.js";import"./useOpenInteractionType-td8pbZZB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DG2CBzix.js";import"./useOnMount-BXKNotY5.js";import"./useAnimationFrame-DC8BapJk.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-ZmOVDXYN.js";import"./index-vjK8kq8c.js";import"./index-DyeoQha9.js";import"./reason-parts-DuWnTpOt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DgR67neW.js";import"./with-selector-BA9pvVkn.js";import"./useValueAsRef-0coIDrWx.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-1LxXjCm2.js";import"./useOpenChangeComplete-Bb1ETHw5.js";import"./useTransitionStatus-bt27XNFw.js";import"./useValueChanged-CwexUIyj.js";import"./store-BdbGoYlY.js";import"./useButton-BrW_urCb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DdbpgcLp.js";import"./composite-DrRmP47D.js";import"./inertValue-CsRENXiM.js";import"./usePopupHandleStore-fLs6yxxb.js";import"./indicator-68waTHvv.js";import"./Button-2GwTIXBd.js";import"./loader-circle-Cqm_t5cU.js";import"./createLucideIcon-C-mYzgRz.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
