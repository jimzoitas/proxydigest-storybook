import{j as o,r}from"./iframe-BaHxLDyn.js";/* empty css                      */import{B as v}from"./button-ClamT55_.js";import{I as x}from"./input-Bz4Ifs1S.js";import{M as h}from"./modal-core-nvcsLxrM.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-5t_2OfwS.js";import"./useRender-BgpRJlMI.js";import"./useRenderElement-hxtVL_gF.js";import"./Indicator-BcHb2QKX.js";import"./cn-a2cGjBH1.js";import"./Button-4a-wU9PJ.js";import"./useButton-DuY-3va6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Btq2XAFZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B8cPouG_.js";import"./createLucideIcon-D025h-zU.js";import"./field-presentation-7ha8wp2f.js";/* empty css                    */import"./composed-surface-m4rmRBh4.js";import"./dialog-BiMMwoCw.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CPqCwRWU.js";import"./overlay-events-Ddgh0Zyk.js";import"./as-child-button-DWFnPTin.js";import"./AlertDialogTrigger-BeWOAlfX.js";import"./DialogTrigger-4ZKSmV6t.js";import"./useOpenInteractionType-C6a26OTB.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BwWqXscp.js";import"./useOnMount-SNFFyrO6.js";import"./useAnimationFrame-BKGXsTmX.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CquZl_lo.js";import"./index-CgrjELQy.js";import"./index-7y2eobVw.js";import"./reason-parts-B-TgRDaL.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-9JMMWinK.js";import"./with-selector-CkzY2M-7.js";import"./useValueAsRef-lMeEonKZ.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DArZkkog.js";import"./useOpenChangeComplete-DmfzNaV9.js";import"./useTransitionStatus-CoVTcmVX.js";import"./useValueChanged-028Mc-Gg.js";import"./store-B80gjRQ5.js";import"./useBaseUiId-BGsVXsQm.js";import"./composite-DrRmP47D.js";import"./inertValue-rAut5wia.js";import"./usePopupHandleStore-DFXdpWZG.js";import"./DialogRoot-BMIpb9_f.js";import"./x-mRFUA-0z.js";import"./popover-ZKwUZ3Ql.js";import"./overlay-anchored-D0gv_vUE.js";import"./numeric-defaults-ob1_9KxY.js";import"./TooltipProvider-m0deauc7.js";import"./safePolygon-Ct41Azj1.js";import"./useFocus-T1VGmixJ.js";import"./FloatingPortalLite-3PIOQS37.js";import"./usePositioner-BJv2kAkx.js";import"./DirectionContext-BDdsvN_Z.js";import"./PopoverPopup-D31mLZ4Q.js";import"./useTriggerFocusGuards-Bu8M8shN.js";import"./useTriggerSwitchTransition-DRU8nOn7.js";import"./useAnchoredPopupScrollLock-Cws42siW.js";import"./ToolbarRootContext-Do3-SGEV.js";import"./PreviewCardPopup-BpBgZ1eg.js";import"./use-group-length-C1y-osTe.js";import"./useTranslation-Ox-Yv7me.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
