import{j as o,r}from"./iframe-BPGouvLw.js";/* empty css                      */import{B as v}from"./button-BsVF9CRi.js";import{I as x}from"./input-Cgndpnpz.js";import{M as h}from"./modal-core-1JNmpZp_.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BLBvDpcC.js";import"./useRender-u_enCu_s.js";import"./useRenderElement-BbhTPWob.js";import"./Indicator-xEeXSOjW.js";import"./cn-a2cGjBH1.js";import"./Button-75kCqhTq.js";import"./useButton-BcBEsQqy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dx9FNnYd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CyMFB_H_.js";import"./createLucideIcon-CHu2mqGg.js";import"./field-presentation-kJZ05JS4.js";/* empty css                    */import"./composed-surface-dYSGeNjy.js";import"./dialog-BcD_1lCf.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BeU33UMv.js";import"./overlay-events-_xRz62wh.js";import"./as-child-button-CWxBRgiG.js";import"./AlertDialogTrigger-CWHO4kq3.js";import"./DialogTrigger-DeGrhadS.js";import"./useOpenInteractionType-ZsVARkNu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CNmWIG4t.js";import"./useOnMount-CZ9jfaz0.js";import"./useAnimationFrame-BhPbIPxK.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BYxRumDQ.js";import"./index-BcRuAIKh.js";import"./index-auf59AFv.js";import"./reason-parts-DeNH6qh5.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-U4rjPJG0.js";import"./with-selector-DtaI40IU.js";import"./useValueAsRef-DLcJ6GLm.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CabiR0Hq.js";import"./useOpenChangeComplete-CTcHSCpk.js";import"./useTransitionStatus-DszJV1Uw.js";import"./useValueChanged-I8Bpo_Wk.js";import"./store-C0vU-cPa.js";import"./useBaseUiId-BfYoEHC1.js";import"./composite-DrRmP47D.js";import"./inertValue-ByZ4NeJy.js";import"./usePopupHandleStore-DBGs3dai.js";import"./DialogRoot-D3ZmyZtw.js";import"./x-C6NTl93N.js";import"./popover-CkR-QP2j.js";import"./overlay-anchored-DH6YI3zU.js";import"./numeric-defaults-RYMSUR0g.js";import"./TooltipProvider-a_W4fjJQ.js";import"./safePolygon-cJhix0jm.js";import"./useFocus-r0Yl0f4W.js";import"./FloatingPortalLite-6ztb8Jtx.js";import"./usePositioner-BcQAQZrL.js";import"./DirectionContext-Cg4h4JR4.js";import"./PopoverPopup-CnarSsCq.js";import"./useTriggerFocusGuards-D2fzYlkx.js";import"./useTriggerSwitchTransition-C0OIZJzN.js";import"./useAnchoredPopupScrollLock-Ct1fBuO-.js";import"./ToolbarRootContext-Dhvwknrl.js";import"./PreviewCardPopup-BpENKyE2.js";import"./use-group-length-unjItbAq.js";import"./useTranslation-BoQzvRFO.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
