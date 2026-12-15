import{j as e}from"./iframe-s0aXOyGa.js";import{C as r}from"./badge.stories-CW1b6gYJ.js";import{I as s}from"./icon-CdS8yRwg.js";import{W as c}from"./wind-C7pc1KBq.js";import{c as p}from"./createLucideIcon-CNdy6lwZ.js";import{T as g}from"./triangle-alert-CS4FQ4nA.js";import{C as l,a as u,b as x}from"./card-BqoblXMi.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./useRender-BGf7BM8w.js";import"./useRenderElement-eKtv2XOk.js";const k=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]],b=p("boxes",k);const v=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]],j=p("droplets",v);const f=[["path",{d:"m16 16 2 2 4-4",key:"gfu2re"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]],w=p("package-check",f),S=["orange","sky","violet","cyan","amber","fuchsia","pink","lime","teal","slate","blue","emerald","red"],V={title:"Design System Package/Category Swatch",component:r,parameters:{controls:{include:["tone","size","appearance","intent","children"]}},args:{tone:"orange",size:"chip",appearance:"filled",intent:"category",children:"Thermal"},argTypes:{tone:{control:"select",options:S},size:{control:"inline-radio",options:["tile","tile-small","chip"]},appearance:{control:"select",options:["filled","outline","dashed"]},intent:{control:"inline-radio",options:["category","destructive"]},children:{control:"text"}},render:({children:a,...n})=>n.size==="chip"?e.jsx(r,{...n,children:a}):e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(r,{...n,"aria-hidden":"true",children:e.jsx(s,{size:n.size==="tile-small"?"extra-small":"medium",children:e.jsx(c,{})})}),a]})},t={},i={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(r,{tone:"sky",size:"tile","aria-hidden":"true",children:e.jsx(s,{children:e.jsx(c,{})})}),e.jsx(r,{tone:"sky",size:"tile-small","aria-hidden":"true",children:e.jsx(s,{size:"extra-small",children:e.jsx(c,{})})}),e.jsx(r,{tone:"sky",size:"chip",children:"Cooling"})]})},y=[{label:"Intermediate",tone:"blue",edge:null,glyph:j},{label:"Final",tone:"emerald",edge:"outline",glyph:w},{label:"Byproduct",tone:"red",edge:"dashed",glyph:b},{label:"Missing input",tone:"red",edge:"outline",glyph:g}],o={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"pf-badge-story-stack",children:[e.jsx("div",{className:"pf-badge-story-row",children:y.map(({label:a,tone:n,edge:h,glyph:C})=>{const m=e.jsx(u,{children:e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(r,{tone:n,size:"tile","aria-hidden":"true",children:e.jsx(s,{children:e.jsx(C,{})})}),e.jsx(x,{children:a}),n==="blue"&&e.jsx(s,{tone:"information",label:"Evaporation",children:e.jsx(c,{})})]})});return h?e.jsx(r,{tone:n,appearance:h,render:e.jsx(l,{appearance:"outlined"}),children:m},a):e.jsx(l,{appearance:"outlined",children:m},a)})}),e.jsx("div",{role:"group","aria-label":"Material categories",className:"pf-badge-story-row",children:y.map(({label:a,tone:n})=>e.jsx(r,{tone:n,size:"chip",children:a},a))})]})},d={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{className:"pf-badge-story-row",children:[!1,!0].map(a=>e.jsxs("div",{className:"pf-badge-story-stack",children:[e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(r,{tone:a?"red":"teal",size:"tile","aria-hidden":"true",children:e.jsx(s,{tone:a?"danger":void 0,children:a?e.jsx(g,{}):e.jsx(b,{})})}),e.jsx("span",{children:a?"Closed sub-recipe with an issue":"Closed sub-recipe"})]}),e.jsx(r,{tone:"teal",appearance:"dashed",intent:a?"destructive":"category",render:e.jsx(l,{appearance:"outlined"}),children:e.jsxs(u,{children:[e.jsx(x,{children:"Open sub-recipe"}),e.jsxs("div",{className:"pf-badge-story-row",children:[e.jsx(r,{tone:"violet",size:"chip",children:"Size"}),e.jsx(r,{tone:a?"red":"emerald",size:"chip",children:a?"Missing input":"Final"})]})]})})]},String(a)))})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source},description:{story:"Choose a category name chip or an icon tile beside its label.",...t.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="pf-badge-story-row">
      <CategorySwatch tone="sky" size="tile" aria-hidden="true">
        <Icon>
          <Wind />
        </Icon>
      </CategorySwatch>
      <CategorySwatch tone="sky" size="tile-small" aria-hidden="true">
        <Icon size="extra-small">
          <Wind />
        </Icon>
      </CategorySwatch>
      <CategorySwatch tone="sky" size="chip">
        Cooling
      </CategorySwatch>
    </div>
}`,...i.parameters?.docs?.source},description:{story:"The same family tone identifies the card, legend symbol and text key.",...i.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="pf-badge-story-stack">
      <div className="pf-badge-story-row">
        {materials.map(({
        label,
        tone,
        edge,
        glyph: Glyph
      }) => {
        const content = <CardHeader>
              <div className="pf-badge-story-row">
                <CategorySwatch tone={tone} size="tile" aria-hidden="true">
                  <Icon>
                    <Glyph />
                  </Icon>
                </CategorySwatch>
                <CardTitle>{label}</CardTitle>
                {tone === "blue" && <Icon tone="information" label="Evaporation">
                    <Wind />
                  </Icon>}
              </div>
            </CardHeader>;
        return edge ? <CategorySwatch key={label} tone={tone} appearance={edge} render={<Card appearance="outlined" />}>
              {content}
            </CategorySwatch> : <Card key={label} appearance="outlined">
              {content}
            </Card>;
      })}
      </div>
      <div role="group" aria-label="Material categories" className="pf-badge-story-row">
        {materials.map(({
        label,
        tone
      }) => <CategorySwatch key={label} tone={tone} size="chip">
            {label}
          </CategorySwatch>)}
      </div>
    </div>
}`,...o.parameters?.docs?.source},description:{story:"A card keeps its surface and reading ink. The dashed edge distinguishes loss from a missing input.",...o.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="pf-badge-story-row">
      {[false, true].map(issue => <div className="pf-badge-story-stack" key={String(issue)}>
          <div className="pf-badge-story-row">
            <CategorySwatch tone={issue ? "red" : "teal"} size="tile" aria-hidden="true">
              <Icon tone={issue ? "danger" : undefined}>
                {issue ? <TriangleAlert /> : <Boxes />}
              </Icon>
            </CategorySwatch>
            <span>
              {issue ? "Closed sub-recipe with an issue" : "Closed sub-recipe"}
            </span>
          </div>
          <CategorySwatch tone="teal" appearance="dashed" intent={issue ? "destructive" : "category"} render={<Card appearance="outlined" />}>
            <CardHeader>
              <CardTitle>Open sub-recipe</CardTitle>
              <div className="pf-badge-story-row">
                <CategorySwatch tone="violet" size="chip">
                  Size
                </CategorySwatch>
                <CategorySwatch tone={issue ? "red" : "emerald"} size="chip">
                  {issue ? "Missing input" : "Final"}
                </CategorySwatch>
              </div>
            </CardHeader>
          </CategorySwatch>
        </div>)}
    </div>
}`,...d.parameters?.docs?.source},description:{story:"The closed tile carries the category. The open frame keeps its dash and changes its edge on error.",...d.parameters?.docs?.description}}};const B=["Playground","ProcessFamily","MaterialCards","SubRecipeFrames"];export{o as MaterialCards,t as Playground,i as ProcessFamily,d as SubRecipeFrames,B as __namedExportsOrder,V as default};
