import{j as e,r as m}from"./iframe-DjsGA563.js";import{A as v,a as B,b as C}from"./ai-composer-BbsMRsvv.js";import{P as R,a as E,b as k}from"./prompt-input-DKAvFRxd.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-hRe_l_2c.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DYGzYgI9.js";import"./indicator-DyPkPTgN.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-L2rSOt-M.js";import"./useButton-BT7KrKch.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Bw1BmBn_.js";import"./useRenderElement-CdVmce1l.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DHnbHyvS.js";import"./createLucideIcon-Z8D7NMCU.js";import"./square-CJ2hgEZY.js";import"./arrow-up-Uz2avfvn.js";import"./select-DNUnB20N.js";/* empty css                    */import"./chevron-down-BUSecpYm.js";import"./floating-BNEmHnI0.js";import"./check-ZxMu8DzH.js";import"./icon-Dr5YAzIL.js";import"./SelectSeparator-FrPOCsUo.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-o8jv-fad.js";import"./reason-parts-ClmrBGL2.js";import"./FloatingRootStore-BH8tezP-.js";import"./useOpenChangeComplete-BcRulpTu.js";import"./index-BfQ_kvhK.js";import"./index-DXwroJVp.js";import"./useAnimationFrame-DvfagH1N.js";import"./useOnMount-C-5MPYQ6.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BxmY4qQb.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-smNzADwW.js";import"./with-selector-DC61pNhE.js";import"./useTimeout-DK4S4qgE.js";import"./useTransitionStatus-VcGj0kkd.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BkeNkVx6.js";import"./useValueAsRef-Bf0fLaIa.js";import"./useSetFieldFocused-BkEjYoK_.js";import"./useBaseUiId-B-ujyHsJ.js";import"./getPseudoElementBounds-BI59kkZW.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B2pNf4dw.js";import"./useOpenInteractionType-CwwnsyXj.js";import"./useTypeahead-Ds1mcHP8.js";import"./inertValue-BEtH0wmu.js";import"./CompositeList-Dre1brFA.js";import"./useCompositeListItem-w6E10Tjv.js";import"./usePositioner-DIqv0QMo.js";import"./DirectionContext-BErQ_L8M.js";import"./useAnchoredPopupScrollLock-D8F1gX--.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CS941tyq.js";import"./composite-DrRmP47D.js";import"./CSPContext-hppa8YLt.js";import"./sparkles-CBfCH21W.js";import"./text-DfWDV7w7.js";import"./tooltip--ia1LwnA.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DEV1e4xh.js";import"./store-CXPUS8cP.js";import"./safePolygon-CO9FMkzk.js";import"./useFocus-CL9ISaKA.js";import"./usePopupHandleStore-CwwDrsgO.js";import"./FloatingPortalLite-DC2eQ8Nh.js";import"./useRender-IyT20ebX.js";import"./paperclip-CUZb26Uh.js";import"./plus-DCuhmNOe.js";import"./book-open-4G9RuBBO.js";import"./book-GEDyRP-6.js";import"./textarea-NBrOPR1Q.js";import"./menu-parts-BwfZBJed.js";import"./chevron-right-8aSkVty3.js";import"./circle-Dm_RFHAD.js";import"./MenuSubmenuTrigger-xVtZ5-4l.js";import"./useTriggerSwitchTransition-B10UHU9a.js";import"./getHighlightReason-DUmp7bPS.js";import"./Separator-Xt54AKO3.js";import"./input-DbiwwwjZ.js";import"./Input-B3wxPsq3.js";import"./MenuList-DutUjavq.js";import"./CompositeItem-DfGGRebH.js";import"./useCompositeItem-CJVUwZOz.js";import"./useTriggerFocusGuards-BB2VtD9X.js";import"./filter-BLWuSSSO.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DI9FHLXe.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
