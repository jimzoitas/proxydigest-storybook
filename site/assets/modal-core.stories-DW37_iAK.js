import{j as o,r}from"./iframe-BaLKXTVZ.js";/* empty css                      */import{B as v}from"./button-B92hx1v6.js";import{I as x}from"./input-CBd2_d-b.js";import{M as h}from"./modal-core-DxZeAJMi.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Bs3gdIOy.js";import"./useRender-o7cvgOlP.js";import"./useRenderElement-DAEH321m.js";import"./Indicator-B05hsvKN.js";import"./cn-a2cGjBH1.js";import"./Button-B4fDcdFw.js";import"./useButton-4nJwHHGe.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-C6mWaHgt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-iJ-0sdHe.js";import"./createLucideIcon-DNtxnA9F.js";import"./field-presentation-DDWwBHbW.js";/* empty css                    */import"./composed-surface-DAzN0_gb.js";import"./dialog-Cniqkpo8.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DXy-fPsj.js";import"./overlay-events-BmoaQhMf.js";import"./as-child-button-BRaJkXM5.js";import"./AlertDialogTrigger-CZFdJ77g.js";import"./DialogTrigger-4XJkloeA.js";import"./useOpenInteractionType-r5bWtnQh.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-Cl7n1FGb.js";import"./useOnMount-CcAT8FYF.js";import"./useAnimationFrame-B_VK79Jr.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-usIxXWEr.js";import"./index-BJYDNYpJ.js";import"./index-Br2N4uY4.js";import"./reason-parts-C-b8wyME.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DKOM7p2G.js";import"./with-selector-ClWjYI3R.js";import"./useValueAsRef-LzBOYc3a.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-gPLiuk2V.js";import"./useOpenChangeComplete-fLRC01VO.js";import"./useTransitionStatus-CLJOv6ZZ.js";import"./useValueChanged-DBQCBTJI.js";import"./store-D-ey7KI0.js";import"./useBaseUiId-CDQFHEGJ.js";import"./composite-DrRmP47D.js";import"./inertValue-NJw3_b3K.js";import"./usePopupHandleStore-_vXMp92a.js";import"./DialogRoot-Uu9fy416.js";import"./x-Dag6_9tZ.js";import"./popover-D8xNuN3d.js";import"./overlay-anchored-BtgyVylC.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-DG4KLwwF.js";import"./safePolygon-Ddrgy5sc.js";import"./useFocus-BYFBkbqC.js";import"./FloatingPortalLite-CqBjlaBj.js";import"./usePositioner-cskJTQPz.js";import"./DirectionContext-DtHgm1Oz.js";import"./PopoverPopup-CyxHzk18.js";import"./useTriggerFocusGuards-1FE1DkFb.js";import"./useTriggerSwitchTransition-WZ8_fuAX.js";import"./useAnchoredPopupScrollLock-FFng4Ity.js";import"./ToolbarRootContext-BlWZcWLR.js";import"./PreviewCardPopup-ZMVC2bTf.js";import"./use-group-length-BSKxsxdC.js";import"./useTranslation-1QZ8CRX8.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: 480
      }
    }
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open form modal"
    }));
    const dialog = within(await within(document.body).findByRole("dialog", {
      name: "Edit details"
    }));
    await userEvent.clear(dialog.getByRole("textbox", {
      name: "Name"
    }));
    await userEvent.type(dialog.getByRole("textbox", {
      name: "Name"
    }), "Updated title");
    await userEvent.click(dialog.getByRole("button", {
      name: "Save"
    }));
    await expect(canvas.getByText("Saved locally: Updated title")).toBeVisible();
    await expect(args.onConfirm).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", {
      name: "Open form modal"
    }));
    await userEvent.click(within(await within(document.body).findByRole("dialog", {
      name: "Edit details"
    })).getByRole("button", {
      name: "Cancel"
    }));
    await expect(args.onCancel).toHaveBeenCalled();
  }
}`,...d.parameters?.docs?.source}}};const Ke=["Playground","InitiallyOpen","SubmitAndCancel"];export{c as InitiallyOpen,p as Playground,d as SubmitAndCancel,Ke as __namedExportsOrder,qe as default};
