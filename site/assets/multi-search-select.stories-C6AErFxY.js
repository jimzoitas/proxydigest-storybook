import{j as i,r as S}from"./iframe-q0WhMuJd.js";import{i as E}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{M as B}from"./multi-search-select-BNI9N2SU.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./field-presentation-m-wEsW1b.js";import"./numeric-defaults-DQKumqOc.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./command-parts-Cx6sG0v1.js";import"./slot-CklJry_t.js";import"./useRender-ppjRKn2R.js";import"./useRenderElement-BNez6mGm.js";import"./Input-CBqSCnrE.js";import"./useIsoLayoutEffect-ZAIUo9gj.js";import"./useTimeout-h-atwNiu.js";import"./useOnMount-D_fyzMOM.js";import"./useSetFieldFocused-Bx3ybpUn.js";import"./useBaseUiId-Ba44lrUY.js";import"./reason-parts-BApRw-7F.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B-E6eZMM.js";import"./search-BNtVKwbW.js";import"./createLucideIcon-B6Bqyevd.js";import"./popover-DWpJkn1O.js";/* empty css                 */import"./overlay-anchored-CznevVtV.js";import"./TooltipProvider-zX93iRbG.js";import"./ReactStore-BndZaRuA.js";import"./index-CQNygJfV.js";import"./index-BM6qMXs5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-aUSE7rvp.js";import"./with-selector-DekU50WY.js";import"./FloatingRootStore-DDVu3xzn.js";import"./useOpenChangeComplete-DFI2w5Ja.js";import"./useAnimationFrame-BMx7XtIl.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BCZCHHV2.js";import"./store-CIOaRZ9Q.js";import"./useValueAsRef-DqQEw2Jk.js";import"./safePolygon-C89XfYZP.js";import"./useFocus-BLaI9yyM.js";import"./usePopupHandleStore-CvsGHaDY.js";import"./FloatingPortalLite-P6RY5toE.js";import"./usePositioner-BYu3euXx.js";import"./DirectionContext-kptREd4i.js";import"./as-child-button-C8Sq_Q2s.js";import"./overlay-events-bXr20kjv.js";/* empty css                            */import"./PopoverPopup-DzhuZWny.js";import"./useButton-BE9lIOfk.js";import"./useTriggerFocusGuards-PKv1Fg0U.js";import"./useOpenInteractionType-C67Z91u4.js";import"./inertValue-DxQrpCx0.js";import"./useTriggerSwitchTransition-eJUJqGRg.js";import"./useAnchoredPopupScrollLock-BaJL8unI.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DztKt7Xx.js";import"./PreviewCardPopup-BLfk-go0.js";import"./use-group-length-CKEw6p3c.js";import"./ProxyLoader-Dg2s7aD_.js";import"./useTranslation-Chm3IC9c.js";import"./Typography-p7YweJux.js";import"./tooltip-BEzEo37V.js";import"./x-D2ISoifC.js";const{expect:n,fn:x,userEvent:a,within:s}=__STORYBOOK_MODULE_TEST__,r=[{value:"oats",label:"Oats",group:"Grains"},{value:"rice",label:"Rice",group:"Grains"},{value:"almond",label:"Almond",group:"Nuts"},{value:"locked",label:"Unavailable",group:"Other",disable:!0}],I=t=>Promise.resolve(r.filter(e=>e.label.toLowerCase().includes(t.toLowerCase())));function k(t){const[e,T]=S.useState(t.value??[]),[f,w]=S.useState("Ready");return i.jsxs("div",{className:"pf-story-multi-search-select-popup-frame",children:[i.jsx(B,{...t,value:e,onChange:o=>{T(o),t.onChange?.(o)},onCreate:(o,C)=>{w(`Created ${o}`),t.onCreate?.(o,C)},onMaxSelected:o=>{w(`Selection limit reached: ${o}`),t.onMaxSelected?.(o)}}),i.jsxs("p",{className:"pf-story-note",children:["Selected:"," ",i.jsx("output",{"aria-label":"Selected ingredients",children:e.map(o=>o.label).join(", ")||"None"})]}),i.jsx("p",{role:"status","aria-label":"Selection notice",children:f})]})}const ze={title:"Components/Inputs/Multiple selector",id:"components-inputs-selection-multiple-selector",component:B,tags:["autodocs"],parameters:{docs:{description:{component:"The product's chip-based multiple selection field. value/onChange is the controlled selection; options is the live option list, defaultOptions is the initial list. Options support fixed, disable and a groupBy metadata key. creatable emits an optimistic onChange plus onCreate(value, fullSelection); persist new entities in onCreate before saving references. maxSelected/onMaxSelected enforce a selection limit. onSearch or onSearchSync supply remote/custom search, with delay and triggerSearchOnFocus. commandProps.label supplies the shared Command input's accessible name; inputProps forwards other input attributes. singleLine keeps chips on one line; portalDropdown escapes clipping ancestors but the current source documents degraded arrow navigation in this mode. Fixed chips cannot be removed; disabled locks all removal. No backend persistence is performed by the specimen."}},controls:{include:["controlSize","value","placeholder","disabled","creatable","maxSelected","groupBy","singleLine","portalDropdown","hideClearAllButton","hidePlaceholderWhenSelected","selectFirstItem"]}},args:{value:[],options:r,placeholder:"Choose ingredients",disabled:!1,creatable:!1,maxSelected:3,groupBy:"",singleLine:!1,portalDropdown:!1,hideClearAllButton:!1,hidePlaceholderWhenSelected:!1,selectFirstItem:!1,commandProps:{label:"Ingredients"},inputProps:{"aria-label":"Ingredients"},onChange:x(),onCreate:x(),onMaxSelected:x()},argTypes:{controlSize:{control:"inline-radio",options:E},value:{control:"object"},placeholder:{control:"text"},disabled:{control:"boolean"},creatable:{control:"boolean"},maxSelected:{control:{type:"number",min:1}},groupBy:{control:"inline-radio",options:["","group"]},singleLine:{control:"boolean"},portalDropdown:{control:"boolean"},hideClearAllButton:{control:"boolean"},hidePlaceholderWhenSelected:{control:"boolean"},selectFirstItem:{control:"boolean"}},render:t=>i.jsx(k,{...t},JSON.stringify([t.value,t.groupBy,!!t.onSearch]))},c={play:async({canvasElement:t})=>{const e=s(t);await a.click(e.getByRole("combobox",{name:"Ingredients"})),await a.click(e.getByTestId("multi-search-select-option-oats")),await n(e.getByLabelText("Selected ingredients")).toHaveTextContent("Oats"),await a.click(e.getByTestId("multi-search-select-clear-all")),await n(e.getByLabelText("Selected ingredients")).toHaveTextContent("None")}},l={args:{groupBy:"group"}},p={args:{value:[{...r[0],fixed:!0},r[1]]},play:async({canvasElement:t})=>{const e=s(t);await a.click(e.getByTestId("multi-search-select-clear-all")),await n(e.getByLabelText("Selected ingredients")).toHaveTextContent(/^Oats$/),await n(e.getByRole("button",{name:"Remove"})).toBeDisabled()}},m={args:{disabled:!0,value:[r[0],r[1]]}},d={args:{creatable:!0},play:async({canvasElement:t})=>{const e=s(t);await a.type(e.getByRole("combobox",{name:"Ingredients"}),"Quinoa"),await a.click(e.getByRole("option",{name:/Create.*Quinoa/i})),await n(e.getByLabelText("Selected ingredients")).toHaveTextContent("Quinoa"),await n(e.getByRole("status",{name:"Selection notice"})).toHaveTextContent("Created Quinoa")}},u={args:{maxSelected:1,value:[r[0]]},play:async({canvasElement:t})=>{const e=s(t);await a.click(e.getByRole("combobox",{name:"Ingredients"})),await a.click(e.getByTestId("multi-search-select-option-rice")),await n(e.getByLabelText("Selected ingredients")).toHaveTextContent(/^Oats$/),await n(e.getByRole("status",{name:"Selection notice"})).toHaveTextContent("Selection limit reached: 1")}},g={args:{onSearch:I,options:void 0,delay:100,triggerSearchOnFocus:!0},play:async({canvasElement:t})=>{const e=s(t);await a.type(e.getByRole("combobox",{name:"Ingredients"}),"alm"),await a.click(await e.findByTestId("multi-search-select-option-almond")),await n(e.getByLabelText("Selected ingredients")).toHaveTextContent("Almond")}},y={args:{singleLine:!0,value:r.slice(0,3)}},v={args:{portalDropdown:!0},parameters:{docs:{description:{story:"Use when clipping ancestors require a portal. The source preserves pointer and text filtering behavior; cross-portal arrow-key navigation is a documented limitation, not claimed as complete keyboard coverage."}}}},h={args:{onSearch:()=>new Promise(()=>{}),triggerSearchOnFocus:!0},parameters:{docs:{description:{story:"Focus the field to show the real async loading indicator. This fixture intentionally keeps the local search pending and sends no network request."}}},play:async({canvasElement:t})=>{const e=s(t);await a.click(e.getByRole("combobox",{name:"Ingredients"})),await n(await e.findByTestId("loader")).toBeVisible()}},b={args:{options:[],delay:100,emptyIndicator:"No matching ingredients"},play:async({canvasElement:t})=>{const e=s(t);await a.type(e.getByRole("combobox",{name:"Ingredients"}),"unlisted"),await n(await e.findByText("No matching ingredients")).toBeVisible()}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox", {
      name: "Ingredients"
    }));
    await userEvent.click(canvas.getByTestId("multi-search-select-option-oats"));
    await expect(canvas.getByLabelText("Selected ingredients")).toHaveTextContent("Oats");
    await userEvent.click(canvas.getByTestId("multi-search-select-clear-all"));
    await expect(canvas.getByLabelText("Selected ingredients")).toHaveTextContent("None");
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    groupBy: "group"
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    value: [{
      ...options[0],
      fixed: true
    }, options[1]]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("multi-search-select-clear-all"));
    await expect(canvas.getByLabelText("Selected ingredients")).toHaveTextContent(/^Oats$/);
    await expect(canvas.getByRole("button", {
      name: "Remove"
    })).toBeDisabled();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    value: [options[0], options[1]]
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    creatable: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("combobox", {
      name: "Ingredients"
    }), "Quinoa");
    await userEvent.click(canvas.getByRole("option", {
      name: /Create.*Quinoa/i
    }));
    await expect(canvas.getByLabelText("Selected ingredients")).toHaveTextContent("Quinoa");
    await expect(canvas.getByRole("status", {
      name: "Selection notice"
    })).toHaveTextContent("Created Quinoa");
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    maxSelected: 1,
    value: [options[0]]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox", {
      name: "Ingredients"
    }));
    await userEvent.click(canvas.getByTestId("multi-search-select-option-rice"));
    await expect(canvas.getByLabelText("Selected ingredients")).toHaveTextContent(/^Oats$/);
    await expect(canvas.getByRole("status", {
      name: "Selection notice"
    })).toHaveTextContent("Selection limit reached: 1");
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    onSearch: search,
    options: undefined,
    delay: 100,
    triggerSearchOnFocus: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("combobox", {
      name: "Ingredients"
    }), "alm");
    await userEvent.click(await canvas.findByTestId("multi-search-select-option-almond"));
    await expect(canvas.getByLabelText("Selected ingredients")).toHaveTextContent("Almond");
  }
}`,...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    singleLine: true,
    value: options.slice(0, 3)
  }
}`,...y.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    portalDropdown: true
  },
  parameters: {
    docs: {
      description: {
        story: "Use when clipping ancestors require a portal. The source preserves pointer and text filtering behavior; cross-portal arrow-key navigation is a documented limitation, not claimed as complete keyboard coverage."
      }
    }
  }
}`,...v.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    onSearch: () => new Promise<Option[]>(() => {
      /* Keep this loading specimen pending. */
    }),
    triggerSearchOnFocus: true
  },
  parameters: {
    docs: {
      description: {
        story: "Focus the field to show the real async loading indicator. This fixture intentionally keeps the local search pending and sends no network request."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox", {
      name: "Ingredients"
    }));
    await expect(await canvas.findByTestId("loader")).toBeVisible();
  }
}`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    options: [],
    delay: 100,
    emptyIndicator: "No matching ingredients"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("combobox", {
      name: "Ingredients"
    }), "unlisted");
    await expect(await canvas.findByText("No matching ingredients")).toBeVisible();
  }
}`,...b.parameters?.docs?.source}}};const We=["Playground","Grouped","FixedSelection","Disabled","Creatable","SelectionLimit","AsyncSearch","SingleLine","PortalDropdown","Loading","EmptyResults"];export{g as AsyncSearch,d as Creatable,m as Disabled,b as EmptyResults,p as FixedSelection,l as Grouped,h as Loading,c as Playground,v as PortalDropdown,u as SelectionLimit,y as SingleLine,We as __namedExportsOrder,ze as default};
