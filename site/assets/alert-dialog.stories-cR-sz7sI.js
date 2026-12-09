import{j as e}from"./iframe-CxMNS0z3.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-CSBvViOT.js";import{B as i}from"./button-CaK9-lmU.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-DHCjzL04.js";import"./DialogTrigger-CqsJpNiU.js";import"./useIsoLayoutEffect-B2xhW-0j.js";import"./useRenderElement-CgYAsuUV.js";import"./useOpenInteractionType-DiW4U81R.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DMUjiaUI.js";import"./useOnMount-WXmU5W0J.js";import"./useAnimationFrame-DXcfQs-b.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DhIgWMua.js";import"./index-ChcImvTB.js";import"./index-Bngh0eIE.js";import"./reason-parts-qUYcxbDA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D8oP--6Y.js";import"./with-selector-Gz6l-z8w.js";import"./useValueAsRef-BdGTOPDv.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-bM7EO3w8.js";import"./useOpenChangeComplete-BeeZAv_n.js";import"./useTransitionStatus-CKY99hN-.js";import"./useValueChanged-DP45LKBw.js";import"./store-Dv-0Ud73.js";import"./useButton-DGiXYbLq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-8hmoI5rs.js";import"./composite-DrRmP47D.js";import"./inertValue-Cq6e9KXu.js";import"./usePopupHandleStore-86xTFU0y.js";import"./indicator-BQzz9eV2.js";import"./Button-D9A7k9aL.js";import"./loader-circle-DXuQekBy.js";import"./createLucideIcon-BsY0jMre.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
