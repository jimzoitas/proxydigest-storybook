import{j as o,r}from"./iframe-B4BdfQBA.js";/* empty css                      */import{B as v}from"./button-BVCrQMNx.js";import{I as x}from"./input-evdN_L1-.js";import{M as h}from"./modal-core-BmCmwDuv.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C11MaB_Z.js";import"./useRender-DsPS58qr.js";import"./useRenderElement-CVxfnyqj.js";import"./Indicator-BanDuxWY.js";import"./cn-a2cGjBH1.js";import"./Button-DQvJx8No.js";import"./useButton-ESafTFuD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BJpzyjzQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C1yNqlV4.js";import"./createLucideIcon-CzMKIvx-.js";import"./field-presentation-DKSJ0htR.js";/* empty css                    */import"./composed-surface-DLFRTmaq.js";import"./dialog-CgnjchvA.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CeXDzjZ6.js";import"./overlay-events-Dnx9G4pZ.js";import"./as-child-button-BYmGUtW1.js";import"./AlertDialogTrigger-Dz2Vt497.js";import"./DialogTrigger-CYgT4yQ7.js";import"./useOpenInteractionType-DKKuKR8H.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-C6gdyq4Y.js";import"./useOnMount-CW3Z-NzT.js";import"./useAnimationFrame-B676us_p.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DptVFu7N.js";import"./index-BQgveM4f.js";import"./index-50NGX1u8.js";import"./reason-parts-B6X2HZDO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Cbp8w16m.js";import"./with-selector-DwY8Qywx.js";import"./useValueAsRef-ClK0uMSB.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-D5beu6rf.js";import"./useOpenChangeComplete-CI5Ki2y6.js";import"./useTransitionStatus-Cr1CCw_v.js";import"./useValueChanged-DPB-_xZE.js";import"./store-DZUCtK3p.js";import"./useBaseUiId-BAnFmaxP.js";import"./composite-DrRmP47D.js";import"./inertValue-DNRjN2_8.js";import"./usePopupHandleStore-msGkTmz3.js";import"./DialogRoot-DItoA7Sy.js";import"./x-DMb8dTV9.js";import"./popover-CTpS0fDz.js";import"./overlay-anchored-Da3wggcb.js";import"./numeric-defaults-ob1_9KxY.js";import"./TooltipProvider-D-amBeZO.js";import"./safePolygon-CQghGnZj.js";import"./useFocus-CeALA_ca.js";import"./FloatingPortalLite-V8rLXEWN.js";import"./usePositioner-VC6oJMLL.js";import"./DirectionContext-Cse_7v6S.js";import"./PopoverPopup-CdoDWsKA.js";import"./useTriggerFocusGuards-BkIyHNMB.js";import"./useTriggerSwitchTransition-CqoZ_UVF.js";import"./useAnchoredPopupScrollLock-DDQZ7-eF.js";import"./ToolbarRootContext-BL1zyjEU.js";import"./PreviewCardPopup-DIdBDttR.js";import"./use-group-length-qO0rJQK_.js";import"./useTranslation-CmnMyrv7.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
