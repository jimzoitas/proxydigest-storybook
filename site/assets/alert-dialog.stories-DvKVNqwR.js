import{j as e}from"./iframe-CQoO2a-g.js";/* empty css               */import{c as o}from"./cn-M6QGW1UD.js";import{A,a as u}from"./AlertDialogTrigger-BNghQYSP.js";import{c as x,D as f,a as h,b as j,d as y,e as T}from"./DialogTrigger-2PEXd9YT.js";import{B as s}from"./button-BmXxFVlr.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./useIsoLayoutEffect-BWcCxQ9H.js";import"./useRenderElement-CsoAtTM_.js";import"./useOpenInteractionType-D9y5zYIx.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-ie30KUPW.js";import"./useOnMount-DQd8bO6r.js";import"./useAnimationFrame-CCTOiuwZ.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-B-0vsCiw.js";import"./index-BFN_uSen.js";import"./index-BCh4S4-4.js";import"./reason-parts-DHxvwJBG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BDghPeGi.js";import"./with-selector-dcoJQr9B.js";import"./useValueAsRef-CBER0slt.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CTo87VKQ.js";import"./useOpenChangeComplete-5x4t5_eK.js";import"./useTransitionStatus-DJSB_R6Z.js";import"./useValueChanged-B_REIAcB.js";import"./store-BdXfig9w.js";import"./useButton-CZw1uYus.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-C5njh3gc.js";import"./composite-DrRmP47D.js";import"./inertValue-BLVThwlz.js";import"./usePopupHandleStore-DQThhq9O.js";import"./indicator-kFuZEQId.js";import"./Button-C7w7oeyi.js";import"./loader-circle-Dj68NZt_.js";import"./createLucideIcon-CgBoUIgm.js";const g=A,C=u,a=x;function n({className:r,children:t,...D}){return e.jsxs(f,{children:[e.jsx(h,{className:"pf-dialog-overlay"}),e.jsx(j,{className:o("pf-dialog-content",r),initialFocus:!0,...D,children:e.jsx("div",{className:"pf-overlay-body",children:t})})]})}function p({className:r,...t}){return e.jsx("div",{className:o("pf-alert-header",r),...t})}function d({className:r,...t}){return e.jsx("div",{className:o("pf-dialog-footer",r),...t})}function c({className:r,...t}){return e.jsx(y,{className:o("pf-alert-title",r),...t})}function m({className:r,...t}){return e.jsx(T,{className:o("pf-dialog-description",r),...t})}n.__docgenInfo={description:"",methods:[],displayName:"AlertDialogContent",props:{className:{required:!1,tsType:{name:"string"},description:""}}};p.__docgenInfo={description:"",methods:[],displayName:"AlertDialogHeader"};d.__docgenInfo={description:"",methods:[],displayName:"AlertDialogFooter"};c.__docgenInfo={description:"",methods:[],displayName:"AlertDialogTitle",props:{className:{required:!1,tsType:{name:"string"},description:""}}};m.__docgenInfo={description:"",methods:[],displayName:"AlertDialogDescription",props:{className:{required:!1,tsType:{name:"string"},description:""}}};const ge={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},i={render:({title:r,description:t})=>e.jsxs(g,{defaultOpen:!0,children:[e.jsx(C,{render:e.jsx(s,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(p,{children:[e.jsx(c,{children:r}),e.jsx(m,{children:t})]}),e.jsx(d,{children:e.jsx(a,{render:e.jsx(s,{}),children:"Keep editing"})})]})]})},l={render:()=>e.jsx(g,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(p,{children:[e.jsx(c,{children:"Delete recipe?"}),e.jsx(m,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(a,{render:e.jsx(s,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(a,{render:e.jsx(s,{intent:"destructive"}),children:"Delete"})]})]})})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};const De=["Playground","Destructive"];export{l as Destructive,i as Playground,De as __namedExportsOrder,ge as default};
