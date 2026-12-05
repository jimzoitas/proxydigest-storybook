import{j as e}from"./iframe-5YWdLWvk.js";/* empty css               */import{c as o}from"./cn-M6QGW1UD.js";import{A,a as u}from"./AlertDialogTrigger-BJXrjN7U.js";import{c as x,D as f,a as h,b as j,d as y,e as T}from"./DialogTrigger-H9PD0ZDJ.js";import{B as s}from"./button-DYKF2bN_.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./useIsoLayoutEffect-MWtCHQ5H.js";import"./useRenderElement-CiA_NMPE.js";import"./useOpenInteractionType-IXUfJ5Qs.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BMY9E_Wp.js";import"./useOnMount-CcTcuB5v.js";import"./useAnimationFrame-CeSuFspF.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CurJ96xD.js";import"./index-BJ1JhSrz.js";import"./index-DfiLokdj.js";import"./reason-parts-C9Am5qbz.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-C6HdrS4y.js";import"./with-selector-Dc_kpz3_.js";import"./useValueAsRef-DEuQJRMF.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-B4JPezn7.js";import"./useOpenChangeComplete-BrcJMexk.js";import"./useTransitionStatus-p3pVRnCO.js";import"./useValueChanged-BiOPoPUW.js";import"./store-DxgiQMY4.js";import"./useButton-aVub1lOt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B34QWywP.js";import"./composite-DrRmP47D.js";import"./inertValue-CIZECjDm.js";import"./usePopupHandleStore-DzNQsjJy.js";import"./indicator-CXnGE7eu.js";import"./Button-DMG0EvNH.js";import"./loader-circle-BZ6ZsERN.js";import"./createLucideIcon-B7TwRUtu.js";const g=A,C=u,a=x;function n({className:r,children:t,...D}){return e.jsxs(f,{children:[e.jsx(h,{className:"pf-dialog-overlay"}),e.jsx(j,{className:o("pf-dialog-content",r),initialFocus:!0,...D,children:e.jsx("div",{className:"pf-overlay-body",children:t})})]})}function p({className:r,...t}){return e.jsx("div",{className:o("pf-alert-header",r),...t})}function d({className:r,...t}){return e.jsx("div",{className:o("pf-dialog-footer",r),...t})}function c({className:r,...t}){return e.jsx(y,{className:o("pf-alert-title",r),...t})}function m({className:r,...t}){return e.jsx(T,{className:o("pf-dialog-description",r),...t})}n.__docgenInfo={description:"",methods:[],displayName:"AlertDialogContent",props:{className:{required:!1,tsType:{name:"string"},description:""}}};p.__docgenInfo={description:"",methods:[],displayName:"AlertDialogHeader"};d.__docgenInfo={description:"",methods:[],displayName:"AlertDialogFooter"};c.__docgenInfo={description:"",methods:[],displayName:"AlertDialogTitle",props:{className:{required:!1,tsType:{name:"string"},description:""}}};m.__docgenInfo={description:"",methods:[],displayName:"AlertDialogDescription",props:{className:{required:!1,tsType:{name:"string"},description:""}}};const ge={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},i={render:({title:r,description:t})=>e.jsxs(g,{defaultOpen:!0,children:[e.jsx(C,{render:e.jsx(s,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(p,{children:[e.jsx(c,{children:r}),e.jsx(m,{children:t})]}),e.jsx(d,{children:e.jsx(a,{render:e.jsx(s,{}),children:"Keep editing"})})]})]})},l={render:()=>e.jsx(g,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(p,{children:[e.jsx(c,{children:"Delete recipe?"}),e.jsx(m,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(a,{render:e.jsx(s,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(a,{render:e.jsx(s,{intent:"destructive"}),children:"Delete"})]})]})})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
