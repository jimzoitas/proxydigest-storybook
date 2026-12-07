import{j as o,r}from"./iframe-BGrT9lZR.js";/* empty css                      */import{B as v}from"./button-CG82sPN0.js";import{I as x}from"./input-Bn68CBXf.js";import{M as h}from"./modal-core-CrjX_y99.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BaXxA86x.js";import"./useRender-CQ3RQ_P6.js";import"./useRenderElement-J7-_XUsp.js";import"./Indicator-D57qsbgj.js";import"./cn-a2cGjBH1.js";import"./Button-jU_UgGW-.js";import"./useButton-92_jVjmt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B7VBsaQ3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CXl8GWwt.js";import"./createLucideIcon-y1ESCmxp.js";import"./field-presentation-D-hk6Rtz.js";/* empty css                    */import"./composed-surface-BAz8EtZL.js";import"./dialog-CB25lBh8.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Cxcj89Gk.js";import"./overlay-events-DjWGY3pA.js";import"./as-child-button-BWrymgNx.js";import"./AlertDialogTrigger-erIDn3KQ.js";import"./DialogTrigger-DUxp0bkw.js";import"./useOpenInteractionType-BE0a9R4I.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DDFQX-qs.js";import"./useOnMount-QUNqGTWE.js";import"./useAnimationFrame-2b7T2o62.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-NyIDmNVt.js";import"./index-vtdEDIrG.js";import"./index-BOgj4Lza.js";import"./reason-parts--5wxbEi9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BEgy7gra.js";import"./with-selector-B2m1xC0y.js";import"./useValueAsRef-5bIF4fX6.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-C5CB3yAJ.js";import"./useOpenChangeComplete-A6kGu3QE.js";import"./useTransitionStatus-BJQ2RAW1.js";import"./useValueChanged-28SNCFE8.js";import"./store-CR3X1eyC.js";import"./useBaseUiId-BqLpP1rk.js";import"./composite-DrRmP47D.js";import"./inertValue-6Z9n_Hc3.js";import"./usePopupHandleStore-ouFs6UU4.js";import"./DialogRoot-Y5JzgKpe.js";import"./x-Bc-ajI6q.js";import"./popover-9uJBQF3d.js";import"./overlay-anchored-0vfdGTpR.js";import"./numeric-defaults-BpAJhb5R.js";import"./TooltipProvider-D0exuuYD.js";import"./safePolygon-CWvitoG4.js";import"./useFocus-BgANcu6J.js";import"./FloatingPortalLite-DYZHfB0g.js";import"./usePositioner-Cmbbwqdz.js";import"./DirectionContext-UGXugBhR.js";import"./PopoverPopup-ClvrWjTw.js";import"./useTriggerFocusGuards-SEk3Uhq4.js";import"./useTriggerSwitchTransition-CHhOJGXI.js";import"./useAnchoredPopupScrollLock-DfCAA-LC.js";import"./ToolbarRootContext-CMEie4Nd.js";import"./PreviewCardPopup-BKC3CcOG.js";import"./use-group-length-DkWUJGTH.js";import"./useTranslation-CopEiDU8.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
