import{j as e,r as m}from"./iframe-ItAp_0GE.js";import{A as v,a as B,b as C}from"./ai-composer-BsGN3EI3.js";import{P as R,a as E,b as k}from"./prompt-input-Dfi6XiP4.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-QG9g0yex.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Pa8AaS7I.js";import"./indicator-Bh9VvOmo.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-89YgHdB5.js";import"./useButton-D2c_jmQQ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DDWw1Ynz.js";import"./useRenderElement-Bn2aFjBJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-WWUE8N_X.js";import"./createLucideIcon-DPHEKMmy.js";import"./square-AbfJry3u.js";import"./arrow-up-CHK3S-aI.js";import"./select-DqYcrjzT.js";/* empty css                    */import"./chevron-down-D1cpIePo.js";import"./floating-BNEmHnI0.js";import"./check-DTuP8fu7.js";import"./icon-CBppYl8X.js";import"./SelectSeparator-B84G_q2D.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BXwAYRh_.js";import"./reason-parts-B4kE8WSv.js";import"./FloatingRootStore-Do060W3j.js";import"./useOpenChangeComplete-BtmmzuBr.js";import"./index-DwHkVX_z.js";import"./index-a1qAhn8z.js";import"./useAnimationFrame-UoUDdjKj.js";import"./useOnMount-CSTIfzBV.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CbHnW586.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1vYdHk2.js";import"./with-selector-esk-vWVb.js";import"./useTimeout-HbMWBegj.js";import"./useTransitionStatus-BRMdSh9N.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BQNJesl4.js";import"./useValueAsRef-etF0Ctre.js";import"./useSetFieldFocused-Cwx36XQg.js";import"./useBaseUiId-DJH3ehLG.js";import"./getPseudoElementBounds-DDCK1hPh.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Dy7OycmT.js";import"./useOpenInteractionType-YLeWiEP4.js";import"./useTypeahead-49-wtue2.js";import"./inertValue-__NMJ7rU.js";import"./CompositeList-CXbc7oVI.js";import"./useCompositeListItem-BGy67Hi8.js";import"./usePositioner-CulWJLAt.js";import"./DirectionContext-HX-vnGY-.js";import"./useAnchoredPopupScrollLock-BBxBpI2V.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DSw-CUQV.js";import"./composite-DrRmP47D.js";import"./CSPContext-CA0aILvi.js";import"./sparkles-eP8fDP1K.js";import"./text-Clm5_Wjj.js";import"./tooltip-D8dq__a2.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CqPb6atu.js";import"./store-DfUcIsNa.js";import"./safePolygon-DH__y3s7.js";import"./useFocus-BDSWA8Ze.js";import"./usePopupHandleStore-BiblOH6t.js";import"./FloatingPortalLite-oUjcyF5U.js";import"./useRender-DLr0Rr56.js";import"./paperclip-DBgUS-OE.js";import"./plus-SgnJLrfm.js";import"./book-open-C9J5mB4F.js";import"./book-Bm9EOG7f.js";import"./textarea-YH8ejWwW.js";import"./menu-parts-JPYxqd87.js";import"./chevron-right-B4Y4BBQt.js";import"./circle-BvOOaSLO.js";import"./MenuSubmenuTrigger-DeQPxHkF.js";import"./useTriggerSwitchTransition-B-y1a6MK.js";import"./getHighlightReason-6Q2827yx.js";import"./Separator-BOKn2pvn.js";import"./input-D9ju0Eyi.js";import"./Input-BfTZr7CB.js";import"./MenuList-WHs2xp8P.js";import"./CompositeItem-_UIpuVNS.js";import"./useCompositeItem-Bj_SdMQC.js";import"./useTriggerFocusGuards-fjs5z-nE.js";import"./filter-Bq3v61ch.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CfCLMzpW.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
