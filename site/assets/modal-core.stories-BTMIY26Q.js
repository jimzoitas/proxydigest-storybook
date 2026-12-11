import{j as o,r}from"./iframe-Sl9476fi.js";/* empty css                      */import{B as v}from"./button-B24zqb9a.js";import{I as x}from"./input-PZzg0N3t.js";import{M as h}from"./modal-core-CHWATjb3.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DImzEioU.js";import"./useRender-DUuI_Ni7.js";import"./useRenderElement-iv3Q1r-a.js";import"./Indicator-kGl4Exg2.js";import"./cn-a2cGjBH1.js";import"./Button-hFmAV1bL.js";import"./useButton-CZCHCmN7.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CGYThbgP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BTc7HcIg.js";import"./createLucideIcon-csgJm7aA.js";import"./field-presentation-_H_wDc1Z.js";/* empty css                    */import"./composed-surface-B9TU0sOo.js";import"./dialog-Dwy_J_R9.js";/* empty css                            *//* empty css                 */import"./overlay-dialog--9I_aR60.js";import"./overlay-events-DX0noCzG.js";import"./as-child-button-BKUn6EJw.js";import"./AlertDialogTrigger-BfGPiHTM.js";import"./DialogTrigger-DhKchAIO.js";import"./useOpenInteractionType-BgqBYdhZ.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DUX0OJzL.js";import"./useOnMount-CAwUTtqz.js";import"./useAnimationFrame-B9gPQ5y8.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-SnKmFjS4.js";import"./index-DVjkwZ4X.js";import"./index-BEXdnYXz.js";import"./reason-parts-B9pCebBR.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CGOeHwKr.js";import"./with-selector-DGzTtunV.js";import"./useValueAsRef-CPUJB09u.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CtjfhZcI.js";import"./useOpenChangeComplete-BZ6dLph7.js";import"./useTransitionStatus-DKCQbbjj.js";import"./useValueChanged-BbeQgevO.js";import"./store-CC9ZXDn6.js";import"./useBaseUiId-BxhNJ_sG.js";import"./composite-DrRmP47D.js";import"./inertValue-CwZijkGi.js";import"./usePopupHandleStore-Ci7fu452.js";import"./DialogRoot-DqmMh_t2.js";import"./x-D0pGc9Lf.js";import"./popover-CTNz8QVP.js";import"./overlay-anchored-C-JsXkOG.js";import"./numeric-defaults-RYMSUR0g.js";import"./TooltipProvider-DU5QkViz.js";import"./safePolygon-DRzr7PIX.js";import"./useFocus-Ci1pRaMB.js";import"./FloatingPortalLite-DZ_Bg_XR.js";import"./usePositioner-BbABe8oX.js";import"./DirectionContext-CwW_PyxB.js";import"./PopoverPopup-B3TLphEr.js";import"./useTriggerFocusGuards-PrOldCol.js";import"./useTriggerSwitchTransition-CkVSMAoa.js";import"./useAnchoredPopupScrollLock-D1DMd1Va.js";import"./ToolbarRootContext-Cdlxx5gu.js";import"./PreviewCardPopup-BuzQIZnm.js";import"./use-group-length-Bp4KG1-y.js";import"./useTranslation-l_eHui49.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
