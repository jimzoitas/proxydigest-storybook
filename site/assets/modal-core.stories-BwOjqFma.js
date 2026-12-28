import{j as o,r}from"./iframe-BUjDPVnK.js";/* empty css                      */import{B as v}from"./button-D4SmM3YR.js";import{I as x}from"./input-Db7DbHS4.js";import{M as h}from"./modal-core-DqRMTKoW.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DpkT6ifJ.js";import"./useRender-CWNTzKgy.js";import"./useRenderElement-BB_tIBlD.js";import"./Indicator-CHM6rzpa.js";import"./cn-a2cGjBH1.js";import"./Button-DJewK78r.js";import"./useButton-CR1MAiBA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DkcCDjby.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C1Kr90Z2.js";import"./createLucideIcon-rKKatfk3.js";import"./field-presentation-CLY3jT1T.js";/* empty css                    */import"./composed-surface-DtYlLcPv.js";import"./dialog-J3KK2m2P.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BDhHoNdM.js";import"./overlay-events-DmfayLJo.js";import"./as-child-button-B6IwVaoY.js";import"./AlertDialogTrigger-etrpqdxO.js";import"./DialogTrigger-CwplQu40.js";import"./useOpenInteractionType-BbVGPtXk.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BKyPMRSh.js";import"./useOnMount-BbywSjt7.js";import"./useAnimationFrame-DiudNHzI.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Do30a4Gy.js";import"./index-CBr4ytjA.js";import"./index-Dc6qZ_wj.js";import"./reason-parts-YkHRL53g.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DM0QuNKW.js";import"./with-selector-Buwrg5K6.js";import"./useValueAsRef-DRMg7m6a.js";import"./FloatingRootStore-DZcnCl8-.js";import"./useOpenChangeComplete-D1Jtw7Xz.js";import"./useTransitionStatus-CoTFTGoj.js";import"./useValueChanged-BT8uE3ku.js";import"./store-BHFolFGe.js";import"./useBaseUiId-Bq6FeMr2.js";import"./composite-DrRmP47D.js";import"./inertValue-CkFsCWGA.js";import"./usePopupHandleStore-RfhXtxBW.js";import"./DialogRoot-ClJyiidC.js";import"./x-CzkDEWqY.js";import"./popover-BOU_bw0y.js";import"./overlay-anchored-5fpInxec.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-C5eAhcoS.js";import"./safePolygon-DexWUnN8.js";import"./useFocus-DVzhC-26.js";import"./FloatingPortalLite-AxHvSPi9.js";import"./usePositioner-DlhPI6rv.js";import"./DirectionContext-D1GEGLmD.js";import"./PopoverPopup-CsMHLuRh.js";import"./useTriggerFocusGuards-DrMWHsAs.js";import"./useTriggerSwitchTransition-dwNFpyQB.js";import"./useAnchoredPopupScrollLock-DhF7MsaU.js";import"./ToolbarRootContext-CTbeMm_D.js";import"./PreviewCardPopup-DMotLWpq.js";import"./use-group-length-Ctzy0Vbg.js";import"./useTranslation-Duj3daH3.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
