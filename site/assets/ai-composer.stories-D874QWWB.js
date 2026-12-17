import{j as e,r as m}from"./iframe-BGrzGH8q.js";import{A as v,a as B,b as C}from"./ai-composer-BBUgB_17.js";import{P as R,a as E,b as k}from"./prompt-input-CZm7tCmC.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DzZWWEu8.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Byl1B1_2.js";import"./indicator-BULCFvv8.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-CUq15Z3A.js";import"./useButton-DoNw6nma.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CYsOOd49.js";import"./useRenderElement-BBkIDt0X.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Cxis2zkO.js";import"./createLucideIcon-Bo6E_Hfg.js";import"./square-BYzlmmvq.js";import"./arrow-up-CHrtvifI.js";import"./select-DJSVzkFV.js";/* empty css                    */import"./chevron-down-D-RhzeD_.js";import"./floating-BNEmHnI0.js";import"./check-BpCeTv2S.js";import"./icon-Mhpdx2lw.js";import"./SelectSeparator-C8ylu4Rg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-D7yyXqVB.js";import"./reason-parts-N81TDxoK.js";import"./FloatingRootStore-DlXDNJyU.js";import"./useOpenChangeComplete-CK2SU7J3.js";import"./index-DTyQGeuP.js";import"./index-C6L-0tFr.js";import"./useAnimationFrame-Cj_KPkJJ.js";import"./useOnMount-CIRf7aXT.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BIDb7Pxj.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1thNkoY.js";import"./with-selector-D2DMPS3T.js";import"./useTimeout-DcIy0l5D.js";import"./useTransitionStatus-CpIyT6SW.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-b0ZehINh.js";import"./useValueAsRef-C3ers6P_.js";import"./useSetFieldFocused-IzjMkRH5.js";import"./useBaseUiId-CnGNlUKN.js";import"./getPseudoElementBounds-Z-eUErf3.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Ba5YN2yE.js";import"./useOpenInteractionType-SJPfIJf9.js";import"./useTypeahead-Bvs4N6A9.js";import"./inertValue-CqoeDb8X.js";import"./CompositeList-BFAu26g7.js";import"./useCompositeListItem-BWTvd20c.js";import"./usePositioner-BLJLL_Dz.js";import"./DirectionContext-3Z9vzXjs.js";import"./useAnchoredPopupScrollLock-BVQWKOVu.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-8OUNb_nT.js";import"./composite-DrRmP47D.js";import"./CSPContext-Y_xefHhJ.js";import"./sparkles-DuvbAsE_.js";import"./text-BdNSIvO3.js";import"./tooltip-CqX62KC_.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-9astACDf.js";import"./store-Uw5odi5y.js";import"./safePolygon-aWU72sSx.js";import"./useFocus-8NVTu9pg.js";import"./usePopupHandleStore-CRPqOUWQ.js";import"./FloatingPortalLite-hsP3yWUj.js";import"./useRender-B6aaJ1tP.js";import"./paperclip-Do6F7Ekp.js";import"./plus-C8h6gx4e.js";import"./book-open-tGA8dVT9.js";import"./book-D9YDlYUE.js";import"./textarea-C1d2V5EE.js";import"./menu-parts-D--4GvMd.js";import"./chevron-right-BfCgj_qB.js";import"./circle-B7UHAP7V.js";import"./MenuSubmenuTrigger-B-WDKmRX.js";import"./useTriggerSwitchTransition-CcfDg1Ko.js";import"./getHighlightReason-hrJQzJbL.js";import"./Separator-DxefmkLG.js";import"./input-B53xmRVB.js";import"./Input-s2DeCZnH.js";import"./MenuList-D7XGLU3W.js";import"./CompositeItem-BANM2Ago.js";import"./useCompositeItem-05r3ODE3.js";import"./useTriggerFocusGuards-vFW9s_HT.js";import"./filter-_Z56Numt.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BHJPVGZ1.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
