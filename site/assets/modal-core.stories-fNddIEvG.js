import{j as o,r}from"./iframe-BUDaFdQ9.js";/* empty css                      */import{B as v}from"./button-BdoyRlhu.js";import{I as x}from"./input-D29zS8xq.js";import{M as h}from"./modal-core-D02-nf4P.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CGyEd-P5.js";import"./useRender-CwM6MYf9.js";import"./useRenderElement-Cjfvgsqw.js";import"./Indicator-BgWL7nch.js";import"./cn-a2cGjBH1.js";import"./Button-DLUvr9-p.js";import"./useButton-DVqP3gGh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DcSnwA-s.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DfpSPmVe.js";import"./createLucideIcon-hX0SH0rq.js";import"./field-presentation-IswuggBi.js";/* empty css                    */import"./composed-surface-BrCLe2gA.js";import"./dialog-CbW2hrXF.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DGmqboud.js";import"./overlay-events-CaGwGaKl.js";import"./as-child-button-CK_zDycv.js";import"./AlertDialogTrigger-C8P4d23y.js";import"./DialogTrigger-CwRT4hRC.js";import"./useOpenInteractionType-WH1NNcbU.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BvA7dCdn.js";import"./useOnMount-Ce7taJXD.js";import"./useAnimationFrame-B7gpASwr.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-C-kVFQO4.js";import"./index-BvkMOXB4.js";import"./index-D3vewdwn.js";import"./reason-parts-BXnykhF_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CPKFAday.js";import"./with-selector-DyP5kNBn.js";import"./useValueAsRef-DtFihlBQ.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BYBzGxjs.js";import"./useOpenChangeComplete-RagWl_mZ.js";import"./useTransitionStatus-scHsS7mF.js";import"./useValueChanged-BnT54ixY.js";import"./store-CXvyP9Yz.js";import"./useBaseUiId-BGg-IntV.js";import"./composite-DrRmP47D.js";import"./inertValue-BtABreOZ.js";import"./usePopupHandleStore-hfPTFmJt.js";import"./DialogRoot-0ZA-mRsn.js";import"./x-CTaAtTan.js";import"./popover-DjOV-6iy.js";import"./overlay-anchored-CwvDgLWT.js";import"./numeric-defaults-CmUSL4q5.js";import"./TooltipProvider-D4JVa9kp.js";import"./safePolygon-DJg6BQvo.js";import"./useFocus-DkymAfw3.js";import"./FloatingPortalLite-BoH-ft_-.js";import"./usePositioner-D7_Mcxsj.js";import"./DirectionContext-B3MjGDN7.js";import"./PopoverPopup-VowD_vjg.js";import"./useTriggerFocusGuards-BHWIJxHs.js";import"./useTriggerSwitchTransition-Bcc9TCAI.js";import"./useAnchoredPopupScrollLock-ZY4-FU2c.js";import"./ToolbarRootContext-CLj3OxlE.js";import"./PreviewCardPopup-Bvdhiva1.js";import"./use-group-length-Cv0swqMR.js";import"./useTranslation-DUERVs_D.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
