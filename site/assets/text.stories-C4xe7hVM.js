import{j as e}from"./iframe-s0aXOyGa.js";import{T as t}from"./text-DZNTqqhw.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-c7ZaqMeW.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CyqX8u2a.js";import"./ReactStore-COIWVoUF.js";import"./index-DXvvVb4M.js";import"./index-7AsDh9KP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-7M7vSnFK.js";import"./useIsoLayoutEffect-D8bKmNwY.js";import"./useRenderElement-eKtv2XOk.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DS9ywOk1.js";import"./with-selector-CJtrlWbp.js";import"./FloatingRootStore-C9HqdBWg.js";import"./useOpenChangeComplete-_KfR50d9.js";import"./useAnimationFrame-2YZ3o4py.js";import"./useOnMount-FUZjrhRB.js";import"./useTimeout-CMWV3kfb.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cq59CUAE.js";import"./store-1DBvrw29.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-xkGhhc4t.js";import"./useBaseUiId-cydhWesF.js";import"./safePolygon-_EdP64VE.js";import"./useFocus-eKrrJ1xd.js";import"./usePopupHandleStore-CSbYezSx.js";import"./FloatingPortalLite-CC0-bAS1.js";import"./usePositioner-yIYLBoX3.js";import"./DirectionContext-Cds2vXuv.js";import"./useRender-BGf7BM8w.js";const l=""+new URL("typeface-BH638nkT.css",import.meta.url).href,c=["body","body-compact","title","subtitle","subtitle-compact","figure","aside","footnote","caption","overline","section-title","section-heading","section-description","body-large","title-compact","detail"],Z={title:"Design System Package/Text",component:t,parameters:{controls:{include:["variant","tone","weight","underline","lines","overflowTooltip","children"]}},args:{variant:"body",children:"The quick brown fox jumps over the lazy dog."},argTypes:{variant:{control:"select",options:c},tone:{control:"select",options:[void 0,"inherit","default","muted","danger","warning","success"]},weight:{control:"select",options:[void 0,"medium","semibold","bold"]},underline:{control:"select",options:[void 0,"hover"]},lines:{control:"select",options:[void 0,1,2]},overflowTooltip:{control:"boolean"},children:{control:"text"}}},n={},r={render:()=>e.jsxs("div",{children:[c.map(d=>e.jsxs(t,{variant:d,children:[d,": The quick brown fox"]},d)),e.jsx(t,{variant:"footnote",tone:"default",children:"footnote, tone default"}),e.jsx(t,{variant:"footnote",tone:"danger",children:"Unable to save the recipe."}),e.jsx(t,{variant:"body",tone:"warning",children:"Review the ingredient quantities."}),e.jsx(t,{variant:"body",tone:"success",children:"Step yield reached 100%."}),e.jsx(t,{variant:"body",tone:"muted",weight:"semibold",children:"body, muted, semibold"})]})},i={render:()=>e.jsxs("div",{children:[e.jsx(t,{variant:"title",render:e.jsx("h2",{}),children:"Heading"}),e.jsx("button",{type:"button",children:e.jsx(t,{variant:"subtitle",render:e.jsx("span",{}),children:"Save"})})]})},o={render:()=>e.jsxs("section",{children:[e.jsx(t,{variant:"subtitle-compact",render:e.jsx("h3",{}),children:"Initial components and processing yield"}),e.jsx(t,{weight:"bold",children:"Total"}),e.jsx(t,{variant:"figure",children:"98.4%"}),e.jsx(t,{variant:"aside",tone:"muted",children:"Project unavailable"}),e.jsx(t,{variant:"body-compact",weight:"medium",underline:"hover",render:e.jsx("a",{href:"#recipe"}),children:"Oat yogurt"}),e.jsx("button",{type:"button","aria-label":"Sort by ingredient name",children:e.jsx(t,{render:e.jsx("span",{}),tone:"inherit",lines:1,children:"Ingredient name"})})]})},a={render:()=>e.jsxs("section",{children:[e.jsx(t,{variant:"overline",tone:"muted",render:e.jsx("h2",{}),children:"Target specs"}),e.jsxs(t,{lines:2,overflowTooltip:!0,children:["Smooth texture with a mild oat flavour.",e.jsx("br",{}),"Unsweetened, with a lightly toasted finish.",e.jsx("br",{}),"Serve chilled."]})]})},s={render:()=>e.jsxs("div",{children:[e.jsx("link",{rel:"stylesheet",href:l}),e.jsx(t,{variant:"title",render:e.jsx("h1",{}),children:"Plant-based yogurt"}),e.jsxs("div",{"data-appearance":"docked",children:[e.jsx(t,{variant:"title",render:e.jsx("h2",{}),children:"Docked recipe"}),e.jsx(t,{variant:"title-compact",weight:"semibold",children:"Explicit emphasis"})]}),e.jsx(t,{variant:"section-heading",render:e.jsx("h2",{}),children:"Workbench"}),e.jsx(t,{variant:"subtitle",weight:"semibold",children:"Review in progress"}),e.jsx(t,{variant:"body",children:"Review concepts, recipes and finished goods for the chilled range."})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <div>
      {VARIANTS.map(variant => <Text key={variant} variant={variant}>
          {variant}: The quick brown fox
        </Text>)}
      <Text variant="footnote" tone="default">
        footnote, tone default
      </Text>
      <Text variant="footnote" tone="danger">
        Unable to save the recipe.
      </Text>
      <Text variant="body" tone="warning">
        Review the ingredient quantities.
      </Text>
      <Text variant="body" tone="success">
        Step yield reached 100%.
      </Text>
      <Text variant="body" tone="muted" weight="semibold">
        body, muted, semibold
      </Text>
    </div>
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div>
      <Text variant="title" render={<h2 />}>
        Heading
      </Text>
      <button type="button">
        <Text variant="subtitle" render={<span />}>
          Save
        </Text>
      </button>
    </div>
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <section>
      <Text variant="subtitle-compact" render={<h3 />}>
        Initial components and processing yield
      </Text>
      <Text weight="bold">Total</Text>
      <Text variant="figure">98.4%</Text>
      <Text variant="aside" tone="muted">
        Project unavailable
      </Text>
      <Text variant="body-compact" weight="medium" underline="hover" render={<a href="#recipe" />}>
        Oat yogurt
      </Text>
      <button type="button" aria-label="Sort by ingredient name">
        <Text render={<span />} tone="inherit" lines={1}>
          Ingredient name
        </Text>
      </button>
    </section>
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <section>
      <Text variant="overline" tone="muted" render={<h2 />}>
        Target specs
      </Text>
      <Text lines={2} overflowTooltip>
        Smooth texture with a mild oat flavour.
        <br />
        Unsweetened, with a lightly toasted finish.
        <br />
        Serve chilled.
      </Text>
    </section>
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div>
      {typefaceUrl && <link rel="stylesheet" href={typefaceUrl} />}
      <Text variant="title" render={<h1 />}>
        Plant-based yogurt
      </Text>
      <div data-appearance="docked">
        <Text variant="title" render={<h2 />}>
          Docked recipe
        </Text>
        <Text variant="title-compact" weight="semibold">
          Explicit emphasis
        </Text>
      </div>
      <Text variant="section-heading" render={<h2 />}>
        Workbench
      </Text>
      <Text variant="subtitle" weight="semibold">
        Review in progress
      </Text>
      <Text variant="body">
        Review concepts, recipes and finished goods for the chilled range.
      </Text>
    </div>
}`,...s.parameters?.docs?.source}}};const $=["Playground","Roles","Inline","RecipeDetails","RecipePreview","PageTypography"];export{i as Inline,s as PageTypography,n as Playground,o as RecipeDetails,a as RecipePreview,r as Roles,$ as __namedExportsOrder,Z as default};
