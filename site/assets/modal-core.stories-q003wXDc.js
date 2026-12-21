import{j as o,r}from"./iframe-DrVHGQTi.js";/* empty css                      */import{B as v}from"./button-CYjpxHdo.js";import{I as x}from"./input-DNg65FSy.js";import{M as h}from"./modal-core-Cr-g5DcE.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Dw7NhugM.js";import"./useRender-D3zMH--z.js";import"./useRenderElement-BqAFaMvb.js";import"./Indicator-DqHMp9rr.js";import"./cn-a2cGjBH1.js";import"./Button-BoxyJSz5.js";import"./useButton-CqohSufa.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DdFFTorP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Car49W5z.js";import"./createLucideIcon-DOHvgQcE.js";import"./field-presentation-B4vttwBY.js";/* empty css                    */import"./composed-surface-f-pWkqhX.js";import"./dialog-Czgtbnfk.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-D0z23GL4.js";import"./overlay-events-mEX6qcm0.js";import"./as-child-button-2wbbf7qn.js";import"./AlertDialogTrigger-BTd_WSlP.js";import"./DialogTrigger-BfU62YWf.js";import"./useOpenInteractionType-B6jBe0vo.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-Pvs290cT.js";import"./useOnMount-8SjbiXHe.js";import"./useAnimationFrame-DtCf9y7L.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CGIy5z1j.js";import"./index-Bn9Vl61y.js";import"./index-2KtG9tYN.js";import"./reason-parts-KXV5NgUz.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-wqCX8BAK.js";import"./with-selector-BsU0TJXl.js";import"./useValueAsRef-C9D_JNRH.js";import"./FloatingRootStore-CS2Smsa1.js";import"./useOpenChangeComplete-wVZLChxe.js";import"./useTransitionStatus-S3jYX3vo.js";import"./useValueChanged-BmzHuZ4_.js";import"./store-C-5NtYCD.js";import"./useBaseUiId-VOMxHd2G.js";import"./composite-DrRmP47D.js";import"./inertValue-Bc_Hv35y.js";import"./usePopupHandleStore-DU0r-Jfs.js";import"./DialogRoot-D8Vr6j5x.js";import"./x-DHGNFufk.js";import"./popover-UmcKpFX6.js";import"./overlay-anchored-CdznZBWr.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-7eSmx_le.js";import"./safePolygon-ADcfes9t.js";import"./useFocus-B8246p3u.js";import"./FloatingPortalLite-CHvXxFeg.js";import"./usePositioner-BrPzx-k6.js";import"./DirectionContext-D6QFpV7Y.js";import"./PopoverPopup-CDqW_5pp.js";import"./useTriggerFocusGuards-CgFtDggW.js";import"./useTriggerSwitchTransition-BBcyvB_A.js";import"./useAnchoredPopupScrollLock-BKM9uPIi.js";import"./ToolbarRootContext-VyjNHP31.js";import"./PreviewCardPopup-vlakBo-r.js";import"./use-group-length-CtbKSwJU.js";import"./useTranslation-CFIUwX0u.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
