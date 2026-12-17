import{j as e,r as m}from"./iframe-Tsz3BOw7.js";import{A as v,a as B,b as C}from"./ai-composer-BEZorDCV.js";import{P as R,a as E,b as k}from"./prompt-input-dquy4ODJ.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-B9XRi7u6.js";import"./preload-helper-PPVm8Dsz.js";import"./button-4UJoyyrD.js";import"./indicator-8VVTp3D4.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-B3M1EVkx.js";import"./useButton-8UQxj3_f.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B_YpnRto.js";import"./useRenderElement-BbCd1vm-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CjlqrQPg.js";import"./createLucideIcon-BvhwlY7g.js";import"./square-BzjBlUbc.js";import"./arrow-up-DtPExZTC.js";import"./select-BcaZdjNo.js";/* empty css                    */import"./chevron-down-yedwOhjP.js";import"./floating-BNEmHnI0.js";import"./check-DDPFHK2t.js";import"./icon-BuEgEPZ2.js";import"./SelectSeparator-BFtzXKW_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BlIJNk4V.js";import"./reason-parts-BfeavavP.js";import"./FloatingRootStore-6nKvB2g1.js";import"./useOpenChangeComplete-DOdduOGy.js";import"./index-C0CxQZbJ.js";import"./index-pHsHdOw1.js";import"./useAnimationFrame-DOdk_pzn.js";import"./useOnMount-CIIQdyk_.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BOty-snv.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DgWQ7rGG.js";import"./with-selector-BFo4V6xr.js";import"./useTimeout-_J6mcVv4.js";import"./useTransitionStatus-GdEYdZ1o.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Crbd7CGw.js";import"./useValueAsRef-CndMdOGW.js";import"./useSetFieldFocused-CPl_iUvt.js";import"./useBaseUiId-Cxw_7qiq.js";import"./getPseudoElementBounds-jyWUumoR.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-GyeQSsL6.js";import"./useOpenInteractionType-DyEBLcCA.js";import"./useTypeahead-CWp9UupX.js";import"./inertValue-C89UoxsQ.js";import"./CompositeList-ZHMjuPOc.js";import"./useCompositeListItem-DkKNI6Hh.js";import"./usePositioner-Dv2uR0fQ.js";import"./DirectionContext-BwTMCTbf.js";import"./useAnchoredPopupScrollLock-BGZD9jKT.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DwY2E2pg.js";import"./composite-DrRmP47D.js";import"./CSPContext-DFoqxss2.js";import"./sparkles-gH-HUM22.js";import"./text-Bxt2yHjj.js";import"./tooltip-BbJStlCE.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CzF3iW_r.js";import"./store-sIn0nS2x.js";import"./safePolygon-DOjp4XDK.js";import"./useFocus-BtdqCX_g.js";import"./usePopupHandleStore-D13P7YC6.js";import"./FloatingPortalLite-CUFxe9Az.js";import"./useRender-C8TUQO-L.js";import"./paperclip-DnnqVixu.js";import"./plus-DqPK3BVR.js";import"./book-open-ChOY0bQW.js";import"./book-B5_MTGFP.js";import"./textarea-DryFcvZO.js";import"./menu-parts-MlWZHJnd.js";import"./chevron-right-BVqJdRkK.js";import"./circle-MvL8LAbW.js";import"./MenuSubmenuTrigger-By1uCglr.js";import"./useTriggerSwitchTransition-Cqvt8jnD.js";import"./getHighlightReason--l8clWa6.js";import"./Separator-CLRPla5f.js";import"./input-DRqsCpNL.js";import"./Input-CxqffNQj.js";import"./MenuList-B-1TUUNl.js";import"./CompositeItem-C_pwCR8c.js";import"./useCompositeItem-B0b9DToE.js";import"./useTriggerFocusGuards-DbfiiCP0.js";import"./filter-DUi9oy_L.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-Bf-c6qpr.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
