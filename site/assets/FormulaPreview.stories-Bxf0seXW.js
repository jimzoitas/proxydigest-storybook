import{j as t}from"./iframe-9vHCk13H.js";import{r as w}from"./ai-output-BijzbtBK.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-Dr6EJ_0n.js";import{B as b}from"./button-DBNs6GDU.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-39A6yHe4.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-bPAx25Cm.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-znUpZ1mw.js";import"./overlay-events-B-WPAND6.js";import"./as-child-button-CDoEiJtk.js";import"./AlertDialogTrigger-WdZ15zdU.js";import"./DialogTrigger-CAWUXSAF.js";import"./useIsoLayoutEffect-CQrBOO-Q.js";import"./useRenderElement-CEoqrs7D.js";import"./useOpenInteractionType-CxGPxqUU.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DAEBCcX4.js";import"./useOnMount-CajhSXcq.js";import"./useAnimationFrame-DWeSlrue.js";import"./composite-BC1XFNjJ.js";import"./ReactStore--AQB8Cjh.js";import"./index-CGT1Q1B9.js";import"./index-By3fwoPL.js";import"./reason-parts-B1ItN28o.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-B3ojhhau.js";import"./with-selector-BUdXvU-T.js";import"./useValueAsRef-DOs59A7I.js";import"./FloatingRootStore-Dc7dV7XM.js";import"./useOpenChangeComplete-CwmywebT.js";import"./useTransitionStatus-lrg2kPqL.js";import"./useValueChanged-CPcEdqBt.js";import"./store-Cw5y7qy9.js";import"./useButton-E6VPrajO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-D55QBif9.js";import"./composite-DrRmP47D.js";import"./inertValue-Bpexw030.js";import"./usePopupHandleStore-BmObOjAk.js";import"./DialogRoot-CXGFHS44.js";import"./x-DgS6NQbI.js";import"./createLucideIcon-A_HrEFZl.js";import"./badge-Cj7ISrWH.js";import"./index-B8k91cqS.js";import"./helpers-CLluFnJV.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-BV3drZF_.js";import"./accordion-BuBtS3cj.js";import"./accordion-C8suCW-Q.js";import"./slot-CCdUBxXx.js";import"./useRender-CDvbVw0Z.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DnnR84wx.js";import"./useControlled-DoF6pZFz.js";import"./CompositeList-_fiyPrl8.js";import"./useCompositeListItem-WyDLOvkd.js";import"./useCollapsiblePanel-ByDt8gOe.js";import"./chevron-down-EgWLvpah.js";import"./skeleton-BEcf_m5U.js";import"./use-api-7T867eeh.js";import"./store-8qqF5G2A.js";import"./index-BQtWxsvZ.js";import"./enums-yL_77rcM.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-5BR2-EwA.js";import"./scale-B7MH0WJI.js";import"./flask-conical-DPyt0KpA.js";import"./square-pen-CWJWguYp.js";import"./index-DbkmQYNx.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-Bxl0mKi9.js";import"./request-BV0kS9ne.js";import"./trackPosthogEvent-C2lx1pOJ.js";import"./package-x-DuPUhJPn.js";import"./arrow-up-right-D1w9uKUF.js";import"./chunk-WWGJGFF6-vPA5YtSD.js";import"./badge-JhUy5nSp.js";import"./cn-M6QGW1UD.js";import"./Indicator-CdwS3qbN.js";import"./Button-Dvbs-xJ0.js";import"./loader-circle-C_AGyRu2.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const sr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

### API and states
formulaId is a string or null; null gives details-unavailable content without a request. formulaName names the dialog and mention. Dialog children must accept the shared DialogTrigger asChild props. Ready, pending, empty and error examples use actual responses; the processing example contains a mixing step. Open recipe links to the source's existing \`/formulas/{id}\` route in a new tab. No recipe is saved or applied.

### Accessibility and host obligations
The inline button is named by the recipe, the modal is titled and scroll capped, and the shared Base UI dialog adapter owns Escape/focus return. Keep ingredients and processing details read-only. Yield/cost values are explicit finite sample responses, not client-calculated authoritative results. Keyboard and click dismissal are exercised; server calculations and browser downloading remain integration responsibilities.`}}}},s={},p={play:async({canvasElement:e})=>{const r=i(e).getByRole("button",{name:"@Oat cocoa drink"});await a(r).toHaveAttribute("data-variant","secondary"),r.focus(),await y.keyboard("{Enter}");const o=i(await i(document.body).findByRole("dialog"));await a(await o.findByText("Oat flour")).toBeVisible(),await a(await o.findByText("Mix beverage")).toBeVisible(),await y.keyboard("{Escape}"),await a(i(document.body).queryByRole("dialog")).not.toBeInTheDocument(),await a(r).toHaveFocus()}},m={args:{surface:"preview"},play:async({canvasElement:e})=>{await a(await i(e).findByText("Mix beverage")).toBeVisible()}},c={args:{surface:"preview"},parameters:{msw:{handlers:w("loading")}}},l={args:{surface:"preview"},parameters:{msw:{handlers:w("error")}},play:async({canvasElement:e})=>{await a(await i(e).findByText("Local recipe preview unavailable")).toBeVisible()}},d={args:{surface:"preview"},parameters:{msw:{handlers:w("empty")}}},u={args:{surface:"preview",formulaId:""}},g={args:{surface:"dialog"},parameters:{docs:{description:{story:"Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."}}}},n={args:{surface:"preview"}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const mention = within(canvasElement).getByRole("button", {
      name: "@Oat cocoa drink"
    });
    await expect(mention).toHaveAttribute("data-variant", "secondary");
    mention.focus();
    await userEvent.keyboard("{Enter}");
    const dialog = within(await within(document.body).findByRole("dialog"));
    await expect(await dialog.findByText("Oat flour")).toBeVisible();
    await expect(await dialog.findByText("Mix beverage")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(within(document.body).queryByRole("dialog")).not.toBeInTheDocument();
    await expect(mention).toHaveFocus();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Mix beverage")).toBeVisible();
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("loading")
    }
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("error")
    }
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Local recipe preview unavailable")).toBeVisible();
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("empty")
    }
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview",
    formulaId: ""
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "dialog"
  },
  parameters: {
    docs: {
      description: {
        story: "Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."
      }
    }
  }
}`,...g.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  }
}`,...n.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...n.parameters?.docs?.description}}};const pr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{g as Anatomy,n as AnatomyPreview,d as Empty,l as Error,c as Loading,u as NoIdentifier,p as OpenMention,s as Playground,m as Processing,pr as __namedExportsOrder,sr as default};
