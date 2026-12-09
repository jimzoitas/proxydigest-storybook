import{j as o,r}from"./iframe-D4jK_Ide.js";/* empty css                      */import{B as v}from"./button-DNathEHE.js";import{I as x}from"./input-BT9NAn57.js";import{M as h}from"./modal-core-CUYoxQVf.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BHwuTsj_.js";import"./useRender-DNGnlcYD.js";import"./useRenderElement-CPECTe_W.js";import"./Indicator-CW99_MN5.js";import"./cn-a2cGjBH1.js";import"./Button-BcWnYPfW.js";import"./useButton-DDev0ud-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B8L085V6.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dl21thAE.js";import"./createLucideIcon-CmcOSHWI.js";import"./field-presentation-88_Lj6Vy.js";/* empty css                    */import"./composed-surface-BZJfWVnY.js";import"./dialog-DBVk_Unb.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CiZ5eRxt.js";import"./overlay-events-DZJLGts_.js";import"./as-child-button-C6SsbCKM.js";import"./AlertDialogTrigger-YpTp19aw.js";import"./DialogTrigger-Bo1HF4Aw.js";import"./useOpenInteractionType-CbqgLbiZ.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BeJPMpCg.js";import"./useOnMount-PmVZDST3.js";import"./useAnimationFrame-Cp4fywOS.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DB_prrFS.js";import"./index-7RPOHy_v.js";import"./index-63yOePes.js";import"./reason-parts-rOH9-Obl.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-C_Uk1iwP.js";import"./with-selector-Cung-fQC.js";import"./useValueAsRef-Ahi_GGg2.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CMu_zZnP.js";import"./useOpenChangeComplete-2j9f9kq9.js";import"./useTransitionStatus-BCuDk_Hk.js";import"./useValueChanged-B9aXT9YU.js";import"./store-CwGdtLsl.js";import"./useBaseUiId-BTTUuaf-.js";import"./composite-DrRmP47D.js";import"./inertValue-CHEhegMf.js";import"./usePopupHandleStore-enscazjF.js";import"./DialogRoot-CWWB3jXu.js";import"./x-efTEeDUL.js";import"./popover-OH7r_MTa.js";import"./overlay-anchored-C45GbKdK.js";import"./numeric-defaults-CmUSL4q5.js";import"./TooltipProvider-D8K78gWv.js";import"./safePolygon-CEvCbsPG.js";import"./useFocus-BB4W12Wn.js";import"./FloatingPortalLite-CjWN2fNV.js";import"./usePositioner-BL659ZPn.js";import"./DirectionContext-BiNc5iFf.js";import"./PopoverPopup-piapUX-Y.js";import"./useTriggerFocusGuards-GHibZetv.js";import"./useTriggerSwitchTransition-QhL6iKwI.js";import"./useAnchoredPopupScrollLock-FJf8dpzW.js";import"./ToolbarRootContext-D1XzV9c5.js";import"./PreviewCardPopup-wBcP5bQB.js";import"./use-group-length-DHckWCj0.js";import"./useTranslation-C9z_kKRN.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
