import{j as e}from"./iframe-BqyRI7XT.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-DhF8XVbg.js";import{B as i}from"./button-D-N9nnhr.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-tczt4TFP.js";import"./DialogTrigger-wzrme3_B.js";import"./useIsoLayoutEffect-CNWMITqV.js";import"./useRenderElement-DmpkSUlN.js";import"./useOpenInteractionType-BLmDZYBJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-B9skhjeI.js";import"./useOnMount-jiYv8M3Q.js";import"./useAnimationFrame-CBxNBtgK.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-J9G1XBVp.js";import"./index-l0XG_wcT.js";import"./index-hfHH_zDb.js";import"./reason-parts-Bm5TGHuY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CjUqMSzB.js";import"./with-selector-Dm_YqNEm.js";import"./useValueAsRef-B8YGbS_J.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CywdnQDE.js";import"./useOpenChangeComplete-5_5zF4ns.js";import"./useTransitionStatus-DeEut9uK.js";import"./useValueChanged-BiCkL-d4.js";import"./store-BNnog4GV.js";import"./useButton-4qVxQ8QD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B89Jw3Eh.js";import"./composite-DrRmP47D.js";import"./inertValue-BDbPDorW.js";import"./usePopupHandleStore-BW6bq_Gw.js";import"./indicator-CVRWtjxf.js";import"./Button-C9BdQYkF.js";import"./loader-circle-CYY7wkSw.js";import"./createLucideIcon-BV7tV6Oc.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
