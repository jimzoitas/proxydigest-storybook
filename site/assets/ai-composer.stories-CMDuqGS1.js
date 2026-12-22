import{j as e,r as m}from"./iframe-BuBpzDvS.js";import{A as v,a as B,b as C}from"./ai-composer-BUc3YFKB.js";import{P as R,a as E,b as k}from"./prompt-input-DrF8gCUC.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-Ce-JGT0q.js";import"./preload-helper-PPVm8Dsz.js";import"./button-PYHAddoH.js";import"./indicator-3P2pKIKb.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-C4yS4Pq8.js";import"./useButton-u-_sfZP0.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DXPn9dMp.js";import"./useRenderElement-C2WvAVnQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BHOYx7n-.js";import"./createLucideIcon-BZ7_jfIq.js";import"./square-32NubVOO.js";import"./arrow-up-CNYDu6Rg.js";import"./select-OaHJQ5_c.js";/* empty css                    */import"./chevron-down-YpppmUKn.js";import"./floating-BNEmHnI0.js";import"./check-DWRWTvaz.js";import"./icon-aAkan2mx.js";import"./SelectSeparator-BHourHdW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-B7N5P1QO.js";import"./reason-parts-D_7mQDEo.js";import"./FloatingRootStore-C9FBYVkv.js";import"./useOpenChangeComplete-FDHkp7QX.js";import"./index-D0K21GVz.js";import"./index-CTfe6G0m.js";import"./useAnimationFrame-LQxPm92K.js";import"./useOnMount-DKZVvW9H.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-N_lIcZ-s.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Chd-2thY.js";import"./with-selector-BR3WmcgA.js";import"./useTimeout-AcloYaQt.js";import"./useTransitionStatus-KCRSJOyL.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C2tl1n--.js";import"./useValueAsRef-D_JVqE7y.js";import"./useSetFieldFocused-Bz4tzsm3.js";import"./useBaseUiId-Dimhuu4E.js";import"./getPseudoElementBounds-ZxD7eV8c.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BbuOe7Cs.js";import"./useOpenInteractionType-Ca1nZG78.js";import"./useTypeahead-DShgZ3o2.js";import"./inertValue-BC3MRRHz.js";import"./CompositeList-DinW2GWJ.js";import"./useCompositeListItem-CR6hG0ea.js";import"./usePositioner-CM3p_3WY.js";import"./DirectionContext-DU6JF2QK.js";import"./useAnchoredPopupScrollLock-CRvlrWsS.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DPERS-JZ.js";import"./composite-DrRmP47D.js";import"./CSPContext-DZ2AO_kB.js";import"./sparkles-mY9Y3KTb.js";import"./text-CM1n8Ccr.js";import"./tooltip-B4OoRL7m.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BSI4x0Q3.js";import"./store-DVP3lozj.js";import"./safePolygon-n2u5Js8_.js";import"./useFocus-CFEu7HIJ.js";import"./usePopupHandleStore-C4Kdi5-w.js";import"./FloatingPortalLite-DPinHuTs.js";import"./useRender-Q6eYJPtB.js";import"./paperclip-C-s8IsNv.js";import"./plus-C0sNwWnX.js";import"./book-open-CnLfhj1Q.js";import"./book-UQNPaoWL.js";import"./textarea-Bng_Z1TE.js";import"./menu-parts-MssLA4E6.js";import"./chevron-right-B8k7exUB.js";import"./circle-C20peg7Q.js";import"./MenuSubmenuTrigger-BSmuxevE.js";import"./useTriggerSwitchTransition-Dp4upla0.js";import"./getHighlightReason-DdzYD3w6.js";import"./Separator-Cw1VoZ8Y.js";import"./input-ZtduHhS7.js";import"./Input-ON56_uu5.js";import"./MenuList-YAZB5sZI.js";import"./CompositeItem-bwOAJCO-.js";import"./useCompositeItem-BiHkAUAp.js";import"./useTriggerFocusGuards-CHNcGK8P.js";import"./filter--HlLwpUY.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-JicFYxVQ.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
