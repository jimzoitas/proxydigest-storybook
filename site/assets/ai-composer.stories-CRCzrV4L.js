import{j as e,r as m}from"./iframe-Cm8XDXTZ.js";import{A as v,a as B,b as C}from"./ai-composer-DMc_9uLN.js";import{P as R,a as E,b as k}from"./prompt-input-CLsqT7QD.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-BhZrVC9H.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Cfgx_13o.js";import"./indicator-BYapK6TQ.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DZ_CYnzd.js";import"./useButton-C-4nx-XH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CndzBRSb.js";import"./useRenderElement-D7iaB06C.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BUcpWBb6.js";import"./createLucideIcon-By-PM0Zb.js";import"./square-Ce4cB3hh.js";import"./arrow-up-Dgab7E1i.js";import"./select-BzI2kmVt.js";/* empty css                    */import"./chevron-down-CsCQpVUg.js";import"./floating-BNEmHnI0.js";import"./check-D9QzpFJh.js";import"./icon-Daj1LK15.js";import"./SelectSeparator-DyGHfio8.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DVL4NOCu.js";import"./reason-parts-D2rMawbO.js";import"./FloatingRootStore-BALYy6iI.js";import"./useOpenChangeComplete-DYXpVcpa.js";import"./index-316G9KSM.js";import"./index-CfxTaUhc.js";import"./useAnimationFrame-XHleqANX.js";import"./useOnMount-B8gkOYIQ.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Cx6cpOQ0.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CrggaeE8.js";import"./with-selector-DqwbUvDa.js";import"./useTimeout-BlAYcMUM.js";import"./useTransitionStatus-BcVNt6sM.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BwcymcCd.js";import"./useValueAsRef-B29S8KL-.js";import"./useSetFieldFocused-BB4TMaGU.js";import"./useBaseUiId-Bf3Ir72F.js";import"./getPseudoElementBounds-B1O6gj5y.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-7c5gkoeD.js";import"./useOpenInteractionType-COu2JRzR.js";import"./useTypeahead-AxT43tS3.js";import"./inertValue-DY2d2EZi.js";import"./CompositeList-D2LZTSBu.js";import"./useCompositeListItem-CIyro01p.js";import"./usePositioner-CzwRUkoV.js";import"./DirectionContext-CpxcLS4n.js";import"./useAnchoredPopupScrollLock-Cj3VEbSF.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CU7WjHCR.js";import"./composite-DrRmP47D.js";import"./CSPContext-fjwIIbvz.js";import"./sparkles-DQtV9QXq.js";import"./text-C12HoGkG.js";import"./tooltip-Dtr02R7A.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-Debrp998.js";import"./store-CJZtUkBm.js";import"./safePolygon-BZIlSUpC.js";import"./useFocus-CO-CoRGF.js";import"./usePopupHandleStore-C0j3Y4yr.js";import"./FloatingPortalLite-DFGxb4vE.js";import"./useRender-4GSQzabl.js";import"./paperclip-TdlB68yw.js";import"./plus-DXAwYNG4.js";import"./book-open-ftAoYJKa.js";import"./book-iPkNWBim.js";import"./textarea-BQxJ2m2O.js";import"./menu-parts-CHh8gdRC.js";import"./chevron-right-Dy3nIwns.js";import"./circle-ftDvbsuV.js";import"./MenuSubmenuTrigger-DsTXl0tk.js";import"./useTriggerSwitchTransition-3GeH5qV2.js";import"./getHighlightReason-bsYAIWEB.js";import"./Separator-BXrBJL0a.js";import"./input-2sN2JW_k.js";import"./Input-C-5sJww_.js";import"./MenuList-CwU80Num.js";import"./CompositeItem-CXp6sSNe.js";import"./useCompositeItem-Dc0DkXOm.js";import"./useTriggerFocusGuards-8FGn7JSH.js";import"./filter-ScXp2_kN.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-C778dwpm.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
