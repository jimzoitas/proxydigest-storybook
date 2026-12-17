import{j as o,r}from"./iframe-jv1RVk8K.js";/* empty css                      */import{B as v}from"./button-BoHQvrcg.js";import{I as x}from"./input-DPGv67K-.js";import{M as h}from"./modal-core-Cch-D2Hx.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CIs6jXcg.js";import"./useRender-C0cG7R_9.js";import"./useRenderElement-DVMNZezY.js";import"./Indicator-_a-CocVw.js";import"./cn-a2cGjBH1.js";import"./Button-DsHkbG0m.js";import"./useButton-BTNRpA-9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Cazu_NCG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-TNogmc9r.js";import"./createLucideIcon-SHkVSDFP.js";import"./field-presentation-DPdnQEFz.js";/* empty css                    */import"./composed-surface-zGJ4VR9I.js";import"./dialog-DLpj-WDe.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BnbkOh66.js";import"./overlay-events-BeEA6Z_6.js";import"./as-child-button-B2j4vBTU.js";import"./AlertDialogTrigger-guvyI5Ss.js";import"./DialogTrigger-dXrKgTj_.js";import"./useOpenInteractionType-BZEHztFK.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-Bymt7yvz.js";import"./useOnMount-DjQ6ytR7.js";import"./useAnimationFrame-B5nNrgfE.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-ByQkorxl.js";import"./index-DG1BBOdK.js";import"./index-Cnpv8x0v.js";import"./reason-parts-gfPtZQHB.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-KgqoZp0S.js";import"./with-selector-C76Ia1_3.js";import"./useValueAsRef-CviKAiOV.js";import"./FloatingRootStore-C5CzSI4B.js";import"./useOpenChangeComplete-CFXWJB2c.js";import"./useTransitionStatus-D1cWgm0N.js";import"./useValueChanged-B7EjYNKX.js";import"./store-BLT_I0fS.js";import"./useBaseUiId-CqqwLf6j.js";import"./composite-DrRmP47D.js";import"./inertValue-Bs6y77Op.js";import"./usePopupHandleStore-lVGm9yZ5.js";import"./DialogRoot-CnVGqPGj.js";import"./x-D2GgdgO2.js";import"./popover-B0hAJvbG.js";import"./overlay-anchored-BPuyjdFC.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-BhbiXCNk.js";import"./safePolygon-DJ2vt9Sh.js";import"./useFocus-xMVWv-4d.js";import"./FloatingPortalLite-BZ_Go5Fm.js";import"./usePositioner-CeAlwALz.js";import"./DirectionContext-CJ8f5_-p.js";import"./PopoverPopup-CXf3ab4z.js";import"./useTriggerFocusGuards-BtxW71lH.js";import"./useTriggerSwitchTransition-Cj2VUIbn.js";import"./useAnchoredPopupScrollLock-CV6Wp38e.js";import"./ToolbarRootContext-g9EfOMnT.js";import"./PreviewCardPopup-BRHRk71K.js";import"./use-group-length-CmggOzYl.js";import"./useTranslation-DdOJ-Bzv.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
