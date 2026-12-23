import{j as o,r}from"./iframe-jAnSH5Tf.js";/* empty css                      */import{B as v}from"./button-BbXyWn5t.js";import{I as x}from"./input-C9v1tvZl.js";import{M as h}from"./modal-core-D6mu-7rp.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-pWiYWIpm.js";import"./useRender-CqsDVz2V.js";import"./useRenderElement-C_ZqbgEi.js";import"./Indicator-B2-1odFf.js";import"./cn-a2cGjBH1.js";import"./Button-KLXCKG0O.js";import"./useButton-Dtjz8CUJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BVITKmmJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-6XmhMPw4.js";import"./createLucideIcon-CJq1-JxC.js";import"./field-presentation-DRG7mh-5.js";/* empty css                    */import"./composed-surface-C3gG6PGT.js";import"./dialog-Bc3q4EkC.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-kHWJEQS9.js";import"./overlay-events-ssp0k-1J.js";import"./as-child-button-DdlOHdew.js";import"./AlertDialogTrigger-BHGksX6N.js";import"./DialogTrigger-BoKz-Xza.js";import"./useOpenInteractionType-DmKt18za.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DVg2hEoH.js";import"./useOnMount-CaB9gnqT.js";import"./useAnimationFrame-Bh7rBz5_.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DustbCZU.js";import"./index-DFHsCDem.js";import"./index-pMdUYN2d.js";import"./reason-parts-CvzF1FHO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BzxFM3co.js";import"./with-selector--a_eMcZJ.js";import"./useValueAsRef-CcYcPtl7.js";import"./FloatingRootStore-DSW6EyrE.js";import"./useOpenChangeComplete-Cm9eEDbO.js";import"./useTransitionStatus-DT9pWVUa.js";import"./useValueChanged-BYPq1spK.js";import"./store-BVcPV4cH.js";import"./useBaseUiId-DYYp32w2.js";import"./composite-DrRmP47D.js";import"./inertValue-GhasL7wX.js";import"./usePopupHandleStore-BBsnSqf6.js";import"./DialogRoot-YYU5NKe_.js";import"./x-BhdnvFCB.js";import"./popover-DLrUP27F.js";import"./overlay-anchored-DNJoXeHa.js";import"./numeric-defaults-sbxQajHi.js";import"./TooltipProvider-CwODjWWy.js";import"./safePolygon-Dy1I0ZPv.js";import"./useFocus-DZ0-eU7q.js";import"./FloatingPortalLite-DF3YPkwh.js";import"./usePositioner-BhgEs9Ja.js";import"./DirectionContext-BEZZvgrA.js";import"./PopoverPopup-_9mQYvxu.js";import"./useTriggerFocusGuards-D_eWzE8U.js";import"./useTriggerSwitchTransition-m8K7t8Wt.js";import"./useAnchoredPopupScrollLock-De_kNnqH.js";import"./ToolbarRootContext-DhkOXRoz.js";import"./PreviewCardPopup-BhCUojYS.js";import"./use-group-length-DRd9GZFl.js";import"./useTranslation-7tp07toR.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const qe=["Playground","InitiallyOpen","SubmitAndCancel"];export{c as InitiallyOpen,p as Playground,d as SubmitAndCancel,qe as __namedExportsOrder,Ve as default};
