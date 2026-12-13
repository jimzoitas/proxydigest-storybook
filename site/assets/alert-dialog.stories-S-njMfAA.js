import{j as e}from"./iframe-DSBlVsdd.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-BDLxbOWO.js";import{B as i}from"./button-B-UGUMN_.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-BIvcAL2x.js";import"./DialogTrigger-B3yT_YWQ.js";import"./useIsoLayoutEffect-N2O5Q6ma.js";import"./useRenderElement-DaemTGC-.js";import"./useOpenInteractionType-Cei9atMq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-EDNHkg4E.js";import"./useOnMount-DjVxe8j-.js";import"./useAnimationFrame-DgPJ8S80.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-VDJFEDQB.js";import"./index-C9dlOU84.js";import"./index-CMJYfz5U.js";import"./reason-parts-PRaFrkBu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-u83oS6O1.js";import"./with-selector-2q6xPoVw.js";import"./useValueAsRef-CiaYxANv.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-R3R9gDoI.js";import"./useOpenChangeComplete-BlXnXrUA.js";import"./useTransitionStatus-oMmTXyce.js";import"./useValueChanged-C1bOaABk.js";import"./store-BGKfuUqf.js";import"./useButton-bywwXgLg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BKOXeksE.js";import"./composite-DrRmP47D.js";import"./inertValue-CjnH6TKm.js";import"./usePopupHandleStore-BZTuKvIe.js";import"./indicator-D40yV8rX.js";import"./Button-DhKp58Qp.js";import"./loader-circle-Brl3NgQ3.js";import"./createLucideIcon-3LlaHaDx.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
