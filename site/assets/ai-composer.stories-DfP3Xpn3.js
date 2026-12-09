import{j as e,r as m}from"./iframe-CwKsx64y.js";import{A as v,a as B,b as C}from"./ai-composer-DU7z6EoS.js";import{P as R,a as E,b as k}from"./prompt-input-BRWnjsTu.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-Ch1Z_2BJ.js";import"./preload-helper-PPVm8Dsz.js";import"./button-COQVOPG7.js";import"./indicator-LAswd-W1.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-rkoxqNrk.js";import"./useButton-BmKKevu_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-KSVoQ7Kp.js";import"./useRenderElement-Bstbozfz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Ceada4JI.js";import"./createLucideIcon-s4YglMKd.js";import"./square-uG93dDZL.js";import"./arrow-up-Dob6IZdb.js";import"./select-CSt-MZUb.js";/* empty css                    */import"./chevron-down-CL1NBhYu.js";import"./floating-BNEmHnI0.js";import"./check-aCS0YYeY.js";import"./icon-BKpSRayc.js";import"./SelectSeparator-vTLZxPGf.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-C88Blo8g.js";import"./reason-parts-D0Ntihjt.js";import"./FloatingRootStore-BhjqHnbV.js";import"./useOpenChangeComplete-CZmcr7RL.js";import"./index-DedrH4ys.js";import"./index-C1DJuw5w.js";import"./useAnimationFrame-CCIiBDtn.js";import"./useOnMount-Ba2wL_GR.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DE7lhNKd.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-ppQT70Lx.js";import"./with-selector-DkI5xee5.js";import"./useTimeout-U5-re5ej.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DNM4X1Rg.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DwiUVWnC.js";import"./useValueAsRef-9myIEZ3J.js";import"./useLabelableId-BONpK-k_.js";import"./useBaseUiId-B8OyEu17.js";import"./getPseudoElementBounds-NdN3_z6J.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BScBcr0b.js";import"./useOpenInteractionType-C4nMd2u9.js";import"./useTypeahead-Oh85WKPC.js";import"./inertValue-NbM98Bag.js";import"./CompositeList-BRqZAfeD.js";import"./useCompositeListItem-BEEWtzb8.js";import"./usePositioner-DdprKFAL.js";import"./DirectionContext-4vBecbXd.js";import"./useAnchoredPopupScrollLock-CsPPKWOu.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CZxB5moY.js";import"./composite-DrRmP47D.js";import"./CSPContext-B_ttSR9Z.js";import"./sparkles-1Ug0xXJS.js";import"./text-Dd4FZEiu.js";import"./useRender-Cr-6g2QJ.js";import"./plus-BgPFfqUa.js";import"./book-open-GyVqHq2-.js";import"./book-Dr-PtX3l.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-CE5BK8dW.js";import"./TooltipProvider-DgrUl3Z8.js";import"./store-DkYLJM4R.js";import"./safePolygon-CoKJXpFj.js";import"./useFocus-B4IxmGdy.js";import"./usePopupHandleStore-CGcG_KNQ.js";import"./FloatingPortalLite-BMNYaj3g.js";import"./textarea-CoWcwG8E.js";import"./menu-parts-DLE-UcCS.js";import"./chevron-right-wrLNWyA7.js";import"./circle-FOjWOnTr.js";import"./MenuSubmenuTrigger-COT-2eEi.js";import"./useTriggerSwitchTransition-Bx6gtYb8.js";import"./getHighlightReason-megbozFx.js";import"./Separator-CHxv492y.js";import"./input-DCC2E4O0.js";import"./Input-CashqP61.js";import"./MenuList-BG46fEQ2.js";import"./CompositeItem-eDDNOJ6U.js";import"./useCompositeItem-B-pLPksn.js";import"./useTriggerFocusGuards-DzSTh5PB.js";import"./filter-rXooe40L.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CFTjE-OU.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
