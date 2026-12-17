import{j as e,r as m}from"./iframe-BcOYpcWY.js";import{A as v,a as B,b as C}from"./ai-composer-th4MHGZg.js";import{P as R,a as E,b as k}from"./prompt-input-DtzPs2mp.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DXQCVRKE.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Zkd6m1Se.js";import"./indicator-CS4cdNbV.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DGZVPaVi.js";import"./useButton-3Uf1TgzP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BZQ-c3vJ.js";import"./useRenderElement-DyMwniRW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BfifObJd.js";import"./createLucideIcon-oqhuIa7W.js";import"./square-DHc14eTo.js";import"./arrow-up-CGxdaaL7.js";import"./select-BEbOS4am.js";/* empty css                    */import"./chevron-down-DnpFw_2s.js";import"./floating-BNEmHnI0.js";import"./check-tLvhnelE.js";import"./icon-Bbxosy55.js";import"./SelectSeparator-ow85SinS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DvonQSMv.js";import"./reason-parts-Dvg5ymzG.js";import"./FloatingRootStore-Dd55KYar.js";import"./useOpenChangeComplete-CGuSsvzL.js";import"./index-BwTSj64y.js";import"./index-BWR1lI4J.js";import"./useAnimationFrame-2IxUcZnP.js";import"./useOnMount-DkTDPH5D.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Csl9-1MM.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Bnar46uV.js";import"./with-selector-BZvk9BQk.js";import"./useTimeout-8I7vJMK6.js";import"./useTransitionStatus-BWwT8Lu0.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BI4SCaje.js";import"./useValueAsRef-CP3rzHTb.js";import"./useSetFieldFocused-C--XwkyH.js";import"./useBaseUiId-DGXb0Vn4.js";import"./getPseudoElementBounds-CulU_aIe.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-EyebiAzX.js";import"./useOpenInteractionType-CB0BylrP.js";import"./useTypeahead-l6heBnMB.js";import"./inertValue-CkLEgfZU.js";import"./CompositeList-MLxddMaW.js";import"./useCompositeListItem-CuTiWwBv.js";import"./usePositioner-CabYmxpa.js";import"./DirectionContext-DZu-9df0.js";import"./useAnchoredPopupScrollLock-BNk1e07L.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CPqUn6qk.js";import"./composite-DrRmP47D.js";import"./CSPContext-C84yF0AP.js";import"./sparkles-CgmSJ4kG.js";import"./text-BvWowrK1.js";import"./tooltip-B2FY7A_v.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-C9aMKk2c.js";import"./store-CUQHF11P.js";import"./safePolygon-ChhNc8au.js";import"./useFocus-BPCOkfeE.js";import"./usePopupHandleStore-B9fPA1iS.js";import"./FloatingPortalLite-Bn3bjLaF.js";import"./useRender-B_pNanPG.js";import"./paperclip-B5HAnr2e.js";import"./plus-DcekrBpH.js";import"./book-open-B9dE-1Fc.js";import"./book--R3o7A9J.js";import"./textarea-BCA_IWqM.js";import"./menu-parts-B-zhHcGO.js";import"./chevron-right-Ndkep4uX.js";import"./circle-Diu4ebDy.js";import"./MenuSubmenuTrigger-Deb-vi8F.js";import"./useTriggerSwitchTransition-Dwo1C9-W.js";import"./getHighlightReason-Cn_t-Y3S.js";import"./Separator-CoT5FvGo.js";import"./input-QVwJpOhI.js";import"./Input-S7Soqdfo.js";import"./MenuList-B_WVuWJy.js";import"./CompositeItem-yPxXGEHP.js";import"./useCompositeItem-Dvuo75yx.js";import"./useTriggerFocusGuards-BxoGgs-p.js";import"./filter-Cdajz-Io.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-WcUYnrRZ.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
