import{j as s,r as c}from"./iframe-BCOvUPOl.js";/* empty css                      */import{B as v}from"./button-6JbsZtpC.js";import{I as f}from"./input-dialog-C4Z0ac3g.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Di6MeGLa.js";import"./useRender-B1h87hwA.js";import"./useRenderElement-D4mjL44Y.js";import"./Indicator-BAiLdsJu.js";import"./cn-a2cGjBH1.js";import"./Button-DIGeykCk.js";import"./useButton-ZppoeupD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BfeeZ0cz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CkSkzR1k.js";import"./createLucideIcon-DSRp39It.js";/* empty css                            */import"./dialog-BNICuvYL.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CDUuvYMb.js";import"./overlay-events-Cb5Rl2Cp.js";import"./as-child-button-BlpFGoug.js";import"./AlertDialogTrigger-BiyhRGJh.js";import"./DialogTrigger-BS60zYLV.js";import"./useOpenInteractionType-qLOkdt5g.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DnLln9hq.js";import"./useOnMount-DQ-4ceYv.js";import"./useAnimationFrame-BzniOIrg.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-hRAimSMX.js";import"./index-HMjhDYT-.js";import"./index-Kd67dJ_k.js";import"./reason-parts-D2wh1ym1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CVN2T5VX.js";import"./with-selector-Cmy6GW9-.js";import"./useValueAsRef-Dqk9hudp.js";import"./FloatingRootStore-ZsRmaBrF.js";import"./useOpenChangeComplete-CuKiJsiB.js";import"./useTransitionStatus-CndqyST6.js";import"./useValueChanged-OfWcxJeF.js";import"./store-jqR0BDrY.js";import"./useBaseUiId-GDb0csOU.js";import"./composite-DrRmP47D.js";import"./inertValue-E96W_XNT.js";import"./usePopupHandleStore-DApf2zSB.js";import"./DialogRoot-UuUy92pn.js";import"./x-CP0rXdUY.js";import"./input-DAmmMMR1.js";import"./field-presentation-CdKMi1uH.js";/* empty css                    */import"./useTranslation-C8aTydDf.js";const{expect:y,userEvent:a,waitFor:w,within:o}=__STORYBOOK_MODULE_TEST__;function b(e){const[r,n]=c.useState(e.open),[t,i]=c.useState(e.initialValue);return c.useEffect(()=>n(e.open),[e.open]),c.useEffect(()=>i(e.initialValue),[e.initialValue]),s.jsxs("div",{className:"pf-story-regular-stack",children:[s.jsx(v,{onClick:()=>n(!0),children:"Rename formula"}),s.jsx(f,{...e,open:r,initialValue:t,onOpenChange:l=>{n(l),e.onOpenChange(l)},onConfirm:async l=>{await e.onConfirm(l),i(l)}}),s.jsxs("p",{role:"status",className:"pf-story-note",children:["Saved name: ",t||"none"]})]})}const ke={title:"Components/Overlays/Input Dialog",component:f,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Controlled single-text dialog used for renaming. Each opening resets the draft from initialValue. Enter confirms the trimmed text unless Shift is held. A blank value cannot be saved. While an async save is pending, the dialog disables its controls and blocks dismissal. Success closes the dialog and restores focus to the opener. Failure keeps the draft for retry."}}},args:{open:!1,initialValue:"Oat drink",title:"Rename formula",placeholder:"Formula name",confirmLabel:"Save name",cancelLabel:"Cancel",onConfirm:()=>{},onOpenChange:()=>{}},argTypes:{open:{control:"boolean"},initialValue:{control:"text"},title:{control:"text"},placeholder:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},onConfirm:{action:"name confirmed"},onOpenChange:{action:"open changed"}},render:e=>s.jsx(b,{...e})},m={},p={args:{initialValue:""}},d={args:{title:void 0,placeholder:void 0,confirmLabel:void 0,cancelLabel:void 0}},u={play:async({canvasElement:e})=>{const r=o(e),n=r.getByRole("button",{name:"Rename formula"});await a.click(n);const t=o(await o(document.body).findByRole("dialog")),i=t.getByRole("textbox",{name:"Rename formula"});await a.clear(i),await a.type(i,"   "),await y(t.getByRole("button",{name:"Save name"})).toBeDisabled(),await a.type(i,"Barley drink  {Enter}"),await w(()=>y(r.getByRole("status")).toHaveTextContent("Saved name: Barley drink")),await y(n).toHaveFocus()}},g={play:async({canvasElement:e})=>{const n=o(e).getByRole("button",{name:"Rename formula"});await a.click(n);let t=o(await o(document.body).findByRole("dialog"));await a.clear(t.getByRole("textbox")),await a.type(t.getByRole("textbox"),"Unsaved name"),await a.click(t.getByRole("button",{name:"Cancel"})),await a.click(n),t=o(await o(document.body).findByRole("dialog")),await y(t.getByRole("textbox")).toHaveValue("Oat drink"),await a.click(t.getByRole("button",{name:"Cancel"}))}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};const Ce=["Playground","EmptyInitialValue","LocalizedDefaults","TrimAndConfirm","CancelDiscardsDraft"];export{g as CancelDiscardsDraft,p as EmptyInitialValue,d as LocalizedDefaults,m as Playground,u as TrimAndConfirm,Ce as __namedExportsOrder,ke as default};
