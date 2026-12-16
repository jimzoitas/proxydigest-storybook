import{j as o,r}from"./iframe-BrubTaL8.js";/* empty css                      */import{B as v}from"./button-CFUSI4Kq.js";import{I as x}from"./input-B9khj9Ry.js";import{M as h}from"./modal-core-1Y6KnRZA.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BSicZg6k.js";import"./useRender-QVDTRp8E.js";import"./useRenderElement-CeePj39s.js";import"./Indicator-Tg1aAKFA.js";import"./cn-a2cGjBH1.js";import"./Button-0Z12Q3xW.js";import"./useButton-BaD7nFHk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BNl-ed6I.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DLgwbxwD.js";import"./createLucideIcon-Bu2x5cpl.js";import"./field-presentation-d7YrYjj0.js";/* empty css                    */import"./composed-surface-zoMTjl95.js";import"./dialog-gqcKQnZL.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Bh9qrRPC.js";import"./overlay-events-gxUIUOTz.js";import"./as-child-button-D4x-axm-.js";import"./AlertDialogTrigger-CGMy9Taq.js";import"./DialogTrigger-M5FS9Ydg.js";import"./useOpenInteractionType-D6RuaDa9.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DuJySYIr.js";import"./useOnMount-Btkzxq5S.js";import"./useAnimationFrame-Jz9wGPNK.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Ps-UWKrB.js";import"./index-BYOGT22U.js";import"./index-B7xg0Png.js";import"./reason-parts-C9jRm6d3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-B9rFqith.js";import"./with-selector-DFqxk3FR.js";import"./useValueAsRef-DbIyIU0g.js";import"./FloatingRootStore-BbG_-Eiv.js";import"./useOpenChangeComplete-BFw_zrFx.js";import"./useTransitionStatus-DEyCjyk1.js";import"./useValueChanged-BddzW3hZ.js";import"./store-DaWY83ZS.js";import"./useBaseUiId-HimflKzK.js";import"./composite-DrRmP47D.js";import"./inertValue-CUrIKAU6.js";import"./usePopupHandleStore-B_mji-eE.js";import"./DialogRoot-Bo4qmBn9.js";import"./x-BShuFO6g.js";import"./popover-DH9-oYyr.js";import"./overlay-anchored-Cze_N25I.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-91QuEQOr.js";import"./safePolygon-kry6DhSZ.js";import"./useFocus-DePNnZcw.js";import"./FloatingPortalLite-Dkk4UGAI.js";import"./usePositioner-CDWxFGvk.js";import"./DirectionContext-Bz-5iaJO.js";import"./PopoverPopup-NlVIkbvN.js";import"./useTriggerFocusGuards-C6e1WF-a.js";import"./useTriggerSwitchTransition-D83xfk-p.js";import"./useAnchoredPopupScrollLock-DeJc0s-Y.js";import"./ToolbarRootContext-Crlr-Vub.js";import"./PreviewCardPopup-CTUpw3u4.js";import"./use-group-length-RMtMK-XH.js";import"./useTranslation-BtSfbbd6.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
