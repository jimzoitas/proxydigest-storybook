import{j as e,r as m}from"./iframe-Dmyngb4V.js";import{A as v,a as B,b as C}from"./ai-composer-CII_WTh8.js";import{P as R,a as E,b as k}from"./prompt-input-DjDtokmx.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-9SsQFI-V.js";import"./preload-helper-PPVm8Dsz.js";import"./button-OL4EUb5D.js";import"./indicator-XT1XiMED.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-C_neze80.js";import"./useButton-QOnxzq6X.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CzffXN8j.js";import"./useRenderElement-B1YAQvgS.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DNIKrxMG.js";import"./createLucideIcon-JdDLLUQY.js";import"./square-CBaiK2eT.js";import"./arrow-up-DeQrUQ2v.js";import"./select-BID2k-eX.js";/* empty css                    */import"./chevron-down-BqOBD6cm.js";import"./floating-BNEmHnI0.js";import"./check-DfX2Qbgo.js";import"./icon-DWy0WQOx.js";import"./SelectSeparator-CacjyzTE.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-0b7RN9jw.js";import"./reason-parts-Du4czrXG.js";import"./FloatingRootStore-DpEmV2YM.js";import"./useOpenChangeComplete-D6xI54gw.js";import"./index-BbyXlttI.js";import"./index-BfUWrE72.js";import"./useAnimationFrame-B5uLvDAm.js";import"./useOnMount-BpUexqoz.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-LDacODwM.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ZQ_yBXiM.js";import"./with-selector-CWTQEFPA.js";import"./useTimeout-XQb_tROR.js";import"./useTransitionStatus-scB9qa2X.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C6xPHDDD.js";import"./useValueAsRef-CUrVVf3V.js";import"./useSetFieldFocused-DzSOvDcp.js";import"./useBaseUiId-1t8gcawr.js";import"./getPseudoElementBounds-D0oBv6OD.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Bya6pv8p.js";import"./useOpenInteractionType-C1_ULxCe.js";import"./useTypeahead-CDWHWime.js";import"./inertValue-C659g-sp.js";import"./CompositeList-Cgh2raBd.js";import"./useCompositeListItem-BAgwE973.js";import"./usePositioner-DU6me53k.js";import"./DirectionContext-DtFFlKuG.js";import"./useAnchoredPopupScrollLock-pbc0ZIcH.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CgTmpuEl.js";import"./composite-DrRmP47D.js";import"./CSPContext-CY9ZzIME.js";import"./sparkles-CWmQjAkL.js";import"./text-BHA23-3w.js";import"./tooltip-BQtLMPfe.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CGjAFkxb.js";import"./store-DFRJqBcJ.js";import"./safePolygon-CfyvACTU.js";import"./useFocus-BMCLtAJE.js";import"./usePopupHandleStore-Bte6ha46.js";import"./FloatingPortalLite-CoC1YkYs.js";import"./useRender-ahbmlYll.js";import"./paperclip-BL8PDCa8.js";import"./plus-CjsZEXZC.js";import"./book-open-CS4wBXtS.js";import"./book-DwvE1I20.js";import"./textarea-DVkbnfa-.js";import"./menu-parts-YOxM9E8_.js";import"./chevron-right-CeBj3_iG.js";import"./circle-CaG-wMOo.js";import"./MenuSubmenuTrigger-DGwQK1na.js";import"./useTriggerSwitchTransition-CFZ7ycwa.js";import"./getHighlightReason-CtYEF5nG.js";import"./Separator-ByGvPsSr.js";import"./input-B4YyGeXr.js";import"./Input-3hz-oOv1.js";import"./MenuList-CjkdTx7f.js";import"./CompositeItem-kEdsMo_t.js";import"./useCompositeItem-Cg_zRggx.js";import"./useTriggerFocusGuards-Nt9opNXS.js";import"./filter-BvPJSNMy.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BXbCaIaL.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
