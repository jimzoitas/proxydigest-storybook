import{j as e,r as m}from"./iframe-L_L2jDLU.js";import{A as v,a as B,b as C}from"./ai-composer-DzhbroHr.js";import{P as R,a as E,b as k}from"./prompt-input-DZN3uyuF.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-Df6UjWST.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BpK4Q8pD.js";import"./indicator-Cw3jE4Yl.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Gvq67TsJ.js";import"./useButton-DY9ayhLi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DudL6L7p.js";import"./useRenderElement-DJTwnJG3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dffg4QeG.js";import"./createLucideIcon-MQepE6jg.js";import"./square-B_Kp1H9B.js";import"./arrow-up-Bhc7p0k6.js";import"./select-CPC3iQs2.js";/* empty css                    */import"./chevron-down-B_vWzhL8.js";import"./floating-BNEmHnI0.js";import"./check--5rsf0vQ.js";import"./icon-CR01QRV7.js";import"./SelectSeparator-Dbtexdii.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-OpZN0KwB.js";import"./reason-parts-BFabCsQ4.js";import"./FloatingRootStore-D7d9KgFx.js";import"./useOpenChangeComplete-ClKrWuQK.js";import"./index-CkpXmN27.js";import"./index-D8isEvQF.js";import"./useAnimationFrame-CDKjiY5B.js";import"./useOnMount-C93hZwRJ.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-ClU2J9MC.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-V3gwwIIl.js";import"./with-selector-DT8BpbQ9.js";import"./useTimeout-CTK5VUh6.js";import"./useTransitionStatus-BXD3_2Qy.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CZMrpmhb.js";import"./useValueAsRef-Bsdll4pw.js";import"./useSetFieldFocused-D5bJ8qRW.js";import"./useBaseUiId-CqgZ9cq7.js";import"./getPseudoElementBounds-DEytlkmm.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Crn8AXog.js";import"./useOpenInteractionType-D7oSuBMe.js";import"./useTypeahead-CIgO5IV3.js";import"./inertValue-xg_hMeF3.js";import"./CompositeList-Ca6s0Z_9.js";import"./useCompositeListItem-C5QhXbgq.js";import"./usePositioner-Dccozv9n.js";import"./DirectionContext-DhMZjkDG.js";import"./useAnchoredPopupScrollLock-BU91oswK.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-D2rG8O0u.js";import"./composite-DrRmP47D.js";import"./CSPContext-CadQUo2k.js";import"./sparkles-BRGYHHnG.js";import"./text-CaGiZwyM.js";import"./tooltip-DFd6cLeG.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-4S1DLq09.js";import"./store-BsRTqaQg.js";import"./safePolygon-BcJYc9AJ.js";import"./useFocus-Dl_CV-TL.js";import"./usePopupHandleStore-BSjdl8b6.js";import"./FloatingPortalLite-CX3dkGp2.js";import"./useRender-BQnDswR6.js";import"./paperclip-Basa4uKh.js";import"./plus-B2-1BX4W.js";import"./book-open-CY7HSStM.js";import"./book-BUIADTqk.js";import"./textarea-DMXzmXEz.js";import"./menu-parts-OcDXkTDo.js";import"./chevron-right-DMwHlC8a.js";import"./circle-CuIA4MfA.js";import"./MenuSubmenuTrigger-DK6CkDpU.js";import"./useTriggerSwitchTransition-BsCgQalg.js";import"./getHighlightReason-B-kfCg4E.js";import"./Separator-Dy5kRSmK.js";import"./input-DldJ4sav.js";import"./Input-KetWD093.js";import"./MenuList-CHaz0sHz.js";import"./CompositeItem-BdUR1V4z.js";import"./useCompositeItem-DVWN4yK9.js";import"./useTriggerFocusGuards-ChLuYOrv.js";import"./filter-DXsliOtQ.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DDMG4HWE.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    isSubmitting: true,
    fill: "gradient"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <HomeControlsExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const overlays = within(canvasElement.ownerDocument.body);
    const message = canvas.getByRole("textbox", {
      name: "Message"
    });
    const send = canvas.getByRole("button", {
      name: labels.send
    });
    await expect(send).toBeDisabled();
    await userEvent.type(message, "Draft a recipe");
    await expect(send).toBeEnabled();
    // Portable stories run without a rendered stylesheet in jsdom.
    if (canvasElement.ownerDocument.fonts) {
      await expect(getComputedStyle(send).backgroundImage).toContain("linear-gradient(");
    }
    await userEvent.click(canvas.getByRole("button", {
      name: "Attach files"
    }));
    await expect(await overlays.findByRole("menuitem", {
      name: "Upload a file"
    })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    const select = canvas.getByRole("combobox", {
      name: "Select an agent"
    });
    await userEvent.click(select);
    await userEvent.click(await overlays.findByRole("option", {
      name: "Regulatory"
    }));
    await expect(select).toHaveTextContent("Regulatory");
    await expect(message).toHaveValue("Draft a recipe");
    await userEvent.click(send);
    const stop = await canvas.findByRole("button", {
      name: labels.stop
    });
    await expect(message).toHaveValue("");
    await userEvent.click(stop);
    await expect(canvas.getByRole("button", {
      name: labels.send
    })).toBeDisabled();
  }
}`,...b.parameters?.docs?.source}}};const Bt=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Bt as __namedExportsOrder,ht as default};
