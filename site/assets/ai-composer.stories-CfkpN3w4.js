import{j as e,r as m}from"./iframe-BCOvUPOl.js";import{A as v,a as B,b as C}from"./ai-composer-BnEXZLvI.js";import{P as R,a as E,b as k}from"./prompt-input-B3yyKCmq.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-Cn6z30jm.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CqSuTaNK.js";import"./indicator-JJVS4UL3.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DIGeykCk.js";import"./useButton-ZppoeupD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BfeeZ0cz.js";import"./useRenderElement-D4mjL44Y.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CkSkzR1k.js";import"./createLucideIcon-DSRp39It.js";import"./square-xhFllPSy.js";import"./arrow-up-7L3qeWmj.js";import"./select-B25aGgEC.js";/* empty css                    */import"./chevron-down-DEQ83j-b.js";import"./floating-BNEmHnI0.js";import"./check-BTjvPWuW.js";import"./icon-DdVR5AIc.js";import"./SelectSeparator-y57UFDLK.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DP1o1I7x.js";import"./reason-parts-D2wh1ym1.js";import"./FloatingRootStore-ZsRmaBrF.js";import"./useOpenChangeComplete-CuKiJsiB.js";import"./index-HMjhDYT-.js";import"./index-Kd67dJ_k.js";import"./useAnimationFrame-BzniOIrg.js";import"./useOnMount-DQ-4ceYv.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-hRAimSMX.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CVN2T5VX.js";import"./with-selector-Cmy6GW9-.js";import"./useTimeout-DnLln9hq.js";import"./useTransitionStatus-CndqyST6.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B_gp5-_e.js";import"./useValueAsRef-Dqk9hudp.js";import"./useSetFieldFocused-CM3A66CC.js";import"./useBaseUiId-GDb0csOU.js";import"./getPseudoElementBounds-CMYgGh-Q.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-OfWcxJeF.js";import"./useOpenInteractionType-qLOkdt5g.js";import"./useTypeahead-CfvqLdzM.js";import"./inertValue-E96W_XNT.js";import"./CompositeList-qVwAY8dS.js";import"./useCompositeListItem-DTWsQI9f.js";import"./usePositioner-BZXEpORW.js";import"./DirectionContext-C-jqksko.js";import"./useAnchoredPopupScrollLock-DCxz05Tu.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CkyCxEEu.js";import"./composite-DrRmP47D.js";import"./CSPContext-gaqKq--L.js";import"./sparkles-DSMrBkaA.js";import"./text-Ci7kaN_x.js";import"./tooltip-CHVyvWiX.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BrtEjF58.js";import"./store-jqR0BDrY.js";import"./safePolygon-x0r725IX.js";import"./useFocus-_virB6tS.js";import"./usePopupHandleStore-DApf2zSB.js";import"./FloatingPortalLite-CvZ_relB.js";import"./useRender-B1h87hwA.js";import"./paperclip-erZHwOW7.js";import"./plus-CgCsSVI4.js";import"./book-open-DCq51_1I.js";import"./book-cp1nFAy4.js";import"./textarea-C5P68gYT.js";import"./menu-parts-Dmv-F3H4.js";import"./chevron-right-BnypEhIx.js";import"./circle-v3N0Ozed.js";import"./MenuSubmenuTrigger-CFITJj1S.js";import"./useTriggerSwitchTransition-Cn8g0r_V.js";import"./getHighlightReason-BF9r0DPl.js";import"./Separator-Bx_xCUiz.js";import"./input-CKGwJ081.js";import"./Input-BdlsUKcd.js";import"./MenuList-CrMKg3TK.js";import"./CompositeItem-D23Y_CJ8.js";import"./useCompositeItem-j5vUlrxR.js";import"./useTriggerFocusGuards-BO0gXX5M.js";import"./filter-72MTxAx7.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CULEqJKO.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
