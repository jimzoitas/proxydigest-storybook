import{j as e,r as m}from"./iframe-jve9Pu0q.js";import{A as v,a as B,b as C}from"./ai-composer-ChVm9zZ9.js";import{P as R,a as E,b as k}from"./prompt-input-DYZ4zHzv.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-Ci_qhtew.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DoTg5vTN.js";import"./indicator-Ch3tWUO7.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-C_TQobuz.js";import"./useButton-CwYGBINW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BC9DXgka.js";import"./useRenderElement-BHqAHJjv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-ZXwGFQQ3.js";import"./createLucideIcon-Cj2Mynct.js";import"./square-Bg5Dtcww.js";import"./arrow-up-C-5iY3WD.js";import"./select-z1JkdEGd.js";/* empty css                    */import"./chevron-down-CymaWh6P.js";import"./floating-BNEmHnI0.js";import"./check-3yK5wlgK.js";import"./icon-CzW7RxF0.js";import"./SelectSeparator-D3pyVtB8.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-D01Jz_CN.js";import"./reason-parts-Do_YNQBx.js";import"./FloatingRootStore-CijrHbog.js";import"./useOpenChangeComplete-FENgqsuh.js";import"./index-BYSaBFPD.js";import"./index-CyBWtUNN.js";import"./useAnimationFrame-vrLphIRF.js";import"./useOnMount-BoXfpqZb.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BCHqcUOL.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DisDdoHF.js";import"./with-selector-CLO-AeN0.js";import"./useTimeout-Dhkz-kFp.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CiOv9yrS.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-4nOObUje.js";import"./useValueAsRef-DAVg6rp-.js";import"./useSetFieldFocused-CTAWoeSY.js";import"./useBaseUiId-BJYiMLHG.js";import"./getPseudoElementBounds-BRqbsz38.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Dc5u8lvz.js";import"./useOpenInteractionType-Dxw2WJ0V.js";import"./useTypeahead-Czj8nxqZ.js";import"./inertValue-CR8WLlFh.js";import"./CompositeList-M0WaDVyz.js";import"./useCompositeListItem-CcuCRzAL.js";import"./usePositioner-CCNY3WPH.js";import"./DirectionContext-Dudq5Cuf.js";import"./useAnchoredPopupScrollLock-0Oj-tybl.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-PmCTvg9Z.js";import"./composite-DrRmP47D.js";import"./CSPContext-CmNxrw7r.js";import"./sparkles-BlDyesPD.js";import"./text-DiAfSlv1.js";import"./useRender-CDs6biXw.js";import"./paperclip-7eZUGXLO.js";import"./plus-BBBgvRNY.js";import"./book-open-BtGzyTVT.js";import"./book-CsHaxhH4.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-zNN1RwUr.js";import"./TooltipProvider-D6q1fI9o.js";import"./store-Dty84b5r.js";import"./safePolygon-CQpRGe3N.js";import"./useFocus-BZ1_W_sC.js";import"./usePopupHandleStore-IapgAn3m.js";import"./FloatingPortalLite-Cjo-1t97.js";import"./textarea-Cwt8_c9a.js";import"./menu-parts-Dfz5HMIM.js";import"./chevron-right-vI6hJHa7.js";import"./circle-DNEcjeBR.js";import"./MenuSubmenuTrigger-QMvO-zSm.js";import"./useTriggerSwitchTransition-C1Z8yMk_.js";import"./getHighlightReason-D-tm9Rtq.js";import"./Separator-BCtWSywH.js";import"./input-ChoYCjIN.js";import"./Input-DrFG4Bf8.js";import"./MenuList-B-jauvHt.js";import"./CompositeItem-DoyBz_SY.js";import"./useCompositeItem-BjjpTrEm.js";import"./useTriggerFocusGuards-DqBwBvBz.js";import"./filter-CJpSxi5T.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-5gcfm37J.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};const Ct=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Ct as __namedExportsOrder,Bt as default};
