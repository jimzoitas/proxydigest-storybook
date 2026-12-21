import{j as e,r as m}from"./iframe-b08CL0Tt.js";import{A as v,a as B,b as C}from"./ai-composer-BAgSvsQm.js";import{P as R,a as E,b as k}from"./prompt-input-HkFoU40r.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-vkcmDHuW.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BTHO0cSy.js";import"./indicator-D-PwhNpO.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BQBVW9tJ.js";import"./useButton-ZH7B4UaM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DnspmUN2.js";import"./useRenderElement-CubbNJPl.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-oG-_W2UD.js";import"./createLucideIcon-CRXxcETd.js";import"./square-Bqh8vzkF.js";import"./arrow-up-BEAyDSZm.js";import"./select-Dxi-Qx3K.js";/* empty css                    */import"./chevron-down-DFyGhwSC.js";import"./floating-BNEmHnI0.js";import"./check-CVe0sG8-.js";import"./icon-fwlx75eO.js";import"./SelectSeparator-oiXwOGqf.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BkgIN_X_.js";import"./reason-parts-CNIlUmXg.js";import"./FloatingRootStore-DHpdOtOy.js";import"./useOpenChangeComplete-BUgiBNZC.js";import"./index-xFlEEnvo.js";import"./index-DDkUOEBV.js";import"./useAnimationFrame-DkFTi-vM.js";import"./useOnMount-CK6-hL3C.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CFC6iAqh.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B5KWJkgy.js";import"./with-selector-DVAayoxm.js";import"./useTimeout-DyLDEu1r.js";import"./useTransitionStatus-GWom9fdl.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CVlpjTCr.js";import"./useValueAsRef-BmSOVqeu.js";import"./useSetFieldFocused-sSYuMR_5.js";import"./useBaseUiId-DFMyleJt.js";import"./getPseudoElementBounds-B9E7eKJB.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-vvbgxW4N.js";import"./useOpenInteractionType-CIDeTdCb.js";import"./useTypeahead-D50HiKqq.js";import"./inertValue-CUhGmloA.js";import"./CompositeList-BNJvgFLh.js";import"./useCompositeListItem-BgnIjL6f.js";import"./usePositioner-BQSA4_zf.js";import"./DirectionContext-CJ-T_buv.js";import"./useAnchoredPopupScrollLock-DLOjYKtP.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CaRs4hK1.js";import"./composite-DrRmP47D.js";import"./CSPContext-C4nLMGPQ.js";import"./sparkles-C0Wp7bJ6.js";import"./text-DdrqPWWn.js";import"./tooltip-CP8vUZ4m.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-C5owzEVS.js";import"./store-BqKduGCp.js";import"./safePolygon-D0HdmRv0.js";import"./useFocus-DLJIbrrN.js";import"./usePopupHandleStore-PPoEdzwl.js";import"./FloatingPortalLite-CIrSM_Il.js";import"./useRender-Bba1x8Px.js";import"./paperclip-CHRF8CfZ.js";import"./plus-Bs7Ynv59.js";import"./book-open-rqus_yQe.js";import"./book-Dr6Fj5xQ.js";import"./textarea-Crt-Kjnm.js";import"./menu-parts-BThs-2_U.js";import"./chevron-right-BS9-tD2s.js";import"./circle-Bxn8BYMW.js";import"./MenuSubmenuTrigger-C0TiSsC-.js";import"./useTriggerSwitchTransition-KOwNEcSM.js";import"./getHighlightReason-82rdZos2.js";import"./Separator-dwpUUexw.js";import"./input-B-KOmIQ5.js";import"./Input-BncaoptN.js";import"./MenuList-DAavd30T.js";import"./CompositeItem-D0hw1n5A.js";import"./useCompositeItem-oVxNonXf.js";import"./useTriggerFocusGuards-DQ3My66s.js";import"./filter-Bs_56vlK.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-C_9Zo3RP.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
