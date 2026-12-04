import{j as s,r as c}from"./iframe-Drn7hyHy.js";/* empty css                      */import{B as v}from"./button-BE1htXVo.js";import{I as f}from"./input-dialog-BX7DbVDL.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C2We7RL-.js";import"./useRender-B4gyvpTx.js";import"./useRenderElement-Bg0k3Fo8.js";import"./Indicator-DvZQM9Al.js";import"./cn-a2cGjBH1.js";import"./Button-BMkS5wRI.js";import"./useButton-DlXV7hyX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BxfORxBT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BqnJySvv.js";import"./createLucideIcon-pBB3pTSO.js";/* empty css                            */import"./dialog-BB9Rc9CJ.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-D1NPDDLJ.js";import"./overlay-events-CYr_3mVn.js";import"./as-child-button-D4T9mz-I.js";import"./AlertDialogTrigger-BsajTYrI.js";import"./DialogTrigger-CcseAptr.js";import"./useOpenInteractionType-CkuY8Etk.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DllDLusv.js";import"./useOnMount-B0erdX5F.js";import"./useAnimationFrame-DjvwBZtr.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-C9CS-M-B.js";import"./index-B5tH0gcg.js";import"./index-DnZfYlZZ.js";import"./reason-parts-C2xs1faM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DWSxy1h6.js";import"./with-selector--Ab7C_OP.js";import"./useValueAsRef-BeL2Wele.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DL_sGpmT.js";import"./useOpenChangeComplete-DX24TP8j.js";import"./useTransitionStatus-eNBFq3yi.js";import"./useValueChanged-CGqJW5GD.js";import"./store-NsX_HItp.js";import"./useBaseUiId-BsoioPR9.js";import"./composite-DrRmP47D.js";import"./inertValue-B_C88sW4.js";import"./usePopupHandleStore-DAlqlCQl.js";import"./DialogRoot-Dni5k7Wb.js";import"./x-DrQDScSi.js";import"./input-kfxkzFFg.js";import"./field-presentation-DML2JP5t.js";/* empty css                    */import"./useTranslation-CVussIuC.js";const{expect:y,userEvent:a,waitFor:w,within:n}=__STORYBOOK_MODULE_TEST__;function b(e){const[r,o]=c.useState(e.open),[t,i]=c.useState(e.initialValue);return c.useEffect(()=>o(e.open),[e.open]),c.useEffect(()=>i(e.initialValue),[e.initialValue]),s.jsxs("div",{className:"pf-story-regular-stack",children:[s.jsx(v,{onClick:()=>o(!0),children:"Rename formula"}),s.jsx(f,{...e,open:r,initialValue:t,onOpenChange:l=>{o(l),e.onOpenChange(l)},onConfirm:async l=>{await e.onConfirm(l),i(l)}}),s.jsxs("p",{role:"status",className:"pf-story-note",children:["Saved name: ",t||"none"]})]})}const Ce={title:"Components/Overlays/Input Dialog",component:f,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Controlled single-text dialog used for renaming. Each opening resets the draft from initialValue. Enter confirms the trimmed text unless Shift is held. A blank value cannot be saved. While an async save is pending, the dialog disables its controls and blocks dismissal. Success closes the dialog and restores focus to the opener. Failure keeps the draft for retry."}}},args:{open:!1,initialValue:"Oat drink",title:"Rename formula",placeholder:"Formula name",confirmLabel:"Save name",cancelLabel:"Cancel",onConfirm:()=>{},onOpenChange:()=>{}},argTypes:{open:{control:"boolean"},initialValue:{control:"text"},title:{control:"text"},placeholder:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},onConfirm:{action:"name confirmed"},onOpenChange:{action:"open changed"}},render:e=>s.jsx(b,{...e})},m={},p={args:{initialValue:""}},d={args:{title:void 0,placeholder:void 0,confirmLabel:void 0,cancelLabel:void 0}},u={play:async({canvasElement:e})=>{const r=n(e),o=r.getByRole("button",{name:"Rename formula"});await a.click(o);const t=n(await n(document.body).findByRole("dialog")),i=t.getByRole("textbox",{name:"Rename formula"});await a.clear(i),await a.type(i,"   "),await y(t.getByRole("button",{name:"Save name"})).toBeDisabled(),await a.type(i,"Barley drink  {Enter}"),await w(()=>y(r.getByRole("status")).toHaveTextContent("Saved name: Barley drink")),await y(o).toHaveFocus()}},g={play:async({canvasElement:e})=>{const o=n(e).getByRole("button",{name:"Rename formula"});await a.click(o);let t=n(await n(document.body).findByRole("dialog"));await a.clear(t.getByRole("textbox")),await a.type(t.getByRole("textbox"),"Unsaved name"),await a.click(t.getByRole("button",{name:"Cancel"})),await a.click(o),t=n(await n(document.body).findByRole("dialog")),await y(t.getByRole("textbox")).toHaveValue("Oat drink"),await a.click(t.getByRole("button",{name:"Cancel"}))}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    initialValue: ""
  }
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: undefined,
    placeholder: undefined,
    confirmLabel: undefined,
    cancelLabel: undefined
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", {
      name: "Rename formula"
    });
    await userEvent.click(trigger);
    const dialog = within(await within(document.body).findByRole("dialog"));
    const input = dialog.getByRole("textbox", {
      name: "Rename formula"
    });
    await userEvent.clear(input);
    await userEvent.type(input, "   ");
    await expect(dialog.getByRole("button", {
      name: "Save name"
    })).toBeDisabled();
    await userEvent.type(input, "Barley drink  {Enter}");
    await waitFor(() => expect(canvas.getByRole("status")).toHaveTextContent("Saved name: Barley drink"));
    await expect(trigger).toHaveFocus();
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", {
      name: "Rename formula"
    });
    await userEvent.click(trigger);
    let dialog = within(await within(document.body).findByRole("dialog"));
    await userEvent.clear(dialog.getByRole("textbox"));
    await userEvent.type(dialog.getByRole("textbox"), "Unsaved name");
    await userEvent.click(dialog.getByRole("button", {
      name: "Cancel"
    }));
    await userEvent.click(trigger);
    dialog = within(await within(document.body).findByRole("dialog"));
    await expect(dialog.getByRole("textbox")).toHaveValue("Oat drink");
    await userEvent.click(dialog.getByRole("button", {
      name: "Cancel"
    }));
  }
}`,...g.parameters?.docs?.source}}};const Se=["Playground","EmptyInitialValue","LocalizedDefaults","TrimAndConfirm","CancelDiscardsDraft"];export{g as CancelDiscardsDraft,p as EmptyInitialValue,d as LocalizedDefaults,m as Playground,u as TrimAndConfirm,Se as __namedExportsOrder,Ce as default};
