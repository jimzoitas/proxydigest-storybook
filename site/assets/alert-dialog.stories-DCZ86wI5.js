import{j as e}from"./iframe-C8-gJaEX.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-DastD9oh.js";import{B as i}from"./button-CrpnPeyE.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-Dm7UJxL3.js";import"./DialogTrigger-wyOy48l9.js";import"./useIsoLayoutEffect-DfSILjYj.js";import"./useRenderElement-B1a987xY.js";import"./useOpenInteractionType-CnZhw9cq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-x_5MXzUm.js";import"./useOnMount-DbkGkVlj.js";import"./useAnimationFrame-C91Kt0Oq.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DVQ3BbnG.js";import"./index-CY1VfF92.js";import"./index-DWnbFTBu.js";import"./reason-parts-DGgv2k_x.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-IZJcfvwc.js";import"./with-selector-BSTh95Tu.js";import"./useValueAsRef-Br9c4tah.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BcWtts7K.js";import"./useOpenChangeComplete-BYy_H8Dt.js";import"./useTransitionStatus-igc8mYTs.js";import"./useValueChanged-C8rstfQA.js";import"./store-DnEWBaYv.js";import"./useButton-B-Jk93wF.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DoaJYOxc.js";import"./composite-DrRmP47D.js";import"./inertValue-CKBTbzpn.js";import"./usePopupHandleStore-COrpx1j8.js";import"./indicator-DkGwCW3K.js";import"./Button-DTfcq8G5.js";import"./loader-circle-BSh8P0KM.js";import"./createLucideIcon-8jEwiKCC.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
